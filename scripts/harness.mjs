// Playwright harness for the Layers site.
//
//   npm run harness                       # against http://localhost:3100
//   npm run harness -- --url https://...  # against a deployment
//   npm run harness -- --only hero        # one check: loader | hero | sections
//
// Checks:
//   loader    The opening curtain shows the wordmark, then lifts, and the
//             hero's cake is already drawn the moment it does.
//   hero      Scroll smoothness. Drives the page with real mouse-wheel
//             notches (down, then straight back up), on an unthrottled CPU
//             and a 4x throttled one, and samples which cake frame is on
//             screen every animation frame. A glitch shows up as the frame
//             index jumping many frames in one paint, or as long paints.
//   sections  Screenshots of every section at desktop and phone sizes, for
//             eyeballing against the reference layout.
//
// Writes PNGs and report.json to harness-output/, and exits non-zero if
// any check fails.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const URL = arg("url", "http://localhost:3100/");
const ONLY = arg("only", null);
const OUT = path.resolve(arg("out", "harness-output"));
// Headed by default, with the window parked off-screen: headless Chromium
// renders on the CPU, where every page (the reference site included) paints
// at ~150ms. Only a GPU-backed browser gives paint timings that mean anything.
const HEADLESS = args.includes("--headless");
mkdirSync(OUT, { recursive: true });

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 3 };

// Smoothness budget. With 80 frames over a 320% pin, one 100px wheel notch
// is ~3 frames of travel; Lenis spreads it over many paints, so any single
// paint advancing more than this is a visible jump.
const MAX_FRAME_JUMP = 4;
const MAX_LONG_PAINT_RATIO = 0.05; // share of paints slower than 50ms

const report = { url: URL, startedAt: new Date().toISOString(), checks: {} };
let failed = false;
const pass = (name, ok, details) => {
  report.checks[name] = { ok, ...details };
  if (!ok) failed = true;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`, JSON.stringify(details));
};

const browser = await chromium.launch({
  headless: HEADLESS,
  args: HEADLESS ? [] : ["--window-position=-2400,0"],
});

async function newPage(viewport) {
  const { isMobile, hasTouch, deviceScaleFactor, ...size } = viewport;
  const context = await browser.newContext({ viewport: size, isMobile, hasTouch, deviceScaleFactor });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return { page, context, errors };
}

async function waitForLoaderGone(page, timeout = 15000) {
  await page.waitForFunction(() => !document.querySelector('[role="status"]'), null, { timeout });
}

// ---------------------------------------------------------------- loader
async function checkLoader() {
  const { page, context, errors } = await newPage(DESKTOP);
  const t0 = Date.now();
  await page.goto(URL, { waitUntil: "commit" });
  await page.waitForSelector('[role="status"]', { timeout: 15000 });
  const wordmark = await page.locator('[role="status"] [role="img"]').getAttribute("aria-label");
  const shots = [];
  for (const ms of [400, 1200]) {
    const wait = ms - (Date.now() - t0);
    if (wait > 0) await page.waitForTimeout(wait);
    const file = `loader-${ms}ms.png`;
    await page.screenshot({ path: path.join(OUT, file), caret: "initial" });
    shots.push(file);
  }
  // The curtain marks itself aria-hidden the moment it starts to lift. The
  // cake must already be drawn by then, or the reveal shows an empty hero.
  await page.waitForSelector('[role="status"][aria-hidden="true"]', { state: "attached", timeout: 15000 });
  const liftedAfterMs = Date.now() - t0;
  const hero = await page.evaluate(() => {
    const c = document.querySelector("canvas");
    return { frame: c?.dataset.frame ?? null, frames: c?.dataset.frames ?? null };
  });
  await waitForLoaderGone(page);
  await page.screenshot({ path: path.join(OUT, "loader-after.png"), caret: "initial" });
  pass("loader", wordmark?.trim().toLowerCase() === "layers" && hero.frame === "0" && errors.length === 0, {
    wordmark,
    liftedAfterMs,
    hero,
    errors,
    shots,
  });
  await context.close();
}

// ---------------------------------------------------------------- hero
async function sampleHeroScroll(page, { frames, direction, intervalMs, maxNotches = 150 }) {
  // Start sampling every animation frame.
  await page.evaluate(() => {
    const c = document.querySelector("canvas");
    window.__samples = [];
    let last = performance.now();
    const loop = (now) => {
      window.__samples.push({ dt: now - last, frame: Number(c.dataset.frame ?? -1) });
      last = now;
      if (window.__sampling) requestAnimationFrame(loop);
    };
    window.__sampling = true;
    requestAnimationFrame(loop);
  });
  // Keep scrolling until the sequence reaches its end in this direction.
  // A fixed distance isn't enough: in phone emulation a wheel notch
  // scrolls about a third as far as on desktop.
  const goal = direction > 0 ? frames - 1 : 0;
  for (let i = 0; i < maxNotches; i++) {
    await page.mouse.wheel(0, 100 * direction);
    await page.waitForTimeout(intervalMs);
    if (i % 5 === 4) {
      const f = await page.evaluate(() => Number(document.querySelector("canvas").dataset.frame));
      if (f === goal) break;
    }
  }
  await page.waitForTimeout(1600); // let Lenis and the scrub settle
  return page.evaluate(() => {
    window.__sampling = false;
    return window.__samples;
  });
}

function summarise(samples) {
  let maxJump = 0;
  let long = 0;
  const seen = new Set();
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1].frame;
    const b = samples[i].frame;
    if (a >= 0 && b >= 0) maxJump = Math.max(maxJump, Math.abs(b - a));
    if (samples[i].dt > 50) long++;
    seen.add(b);
  }
  const dts = samples.map((s) => s.dt).sort((x, y) => x - y);
  return {
    paints: samples.length,
    distinctFrames: seen.size,
    maxFrameJump: maxJump,
    longPaints: long,
    p95PaintMs: Math.round(dts[Math.floor(dts.length * 0.95)] ?? 0),
  };
}

async function checkHero(viewport, label, cpuThrottle) {
  const { page, context, errors } = await newPage(viewport);
  await page.goto(URL);
  await waitForLoaderGone(page);
  await page.waitForTimeout(500);
  if (cpuThrottle > 1) {
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuThrottle });
  }
  await page.mouse.move(viewport.width / 2, viewport.height / 2);
  const frames = await page.evaluate(() => Number(document.querySelector("canvas")?.dataset.frames ?? 0));
  // Steady scroll down through the whole pin, then a fast flick back up.
  const down = summarise(await sampleHeroScroll(page, { frames, direction: 1, intervalMs: 60 }));
  const up = summarise(await sampleHeroScroll(page, { frames, direction: -1, intervalMs: 25 }));
  // Every frame of the sequence must actually reach the screen, with no
  // big jumps between paints. Paint timing is only judged unthrottled and
  // headed: throttling and software rendering slow every page, so there
  // it's reported, not graded.
  const ok = [down, up].every(
    (r) =>
      // A fast flick may legitimately step 2 frames at a paint; what must
      // not happen is whole stretches of the sequence going missing.
      r.distinctFrames >= Math.floor(frames * 0.9) &&
      r.maxFrameJump <= MAX_FRAME_JUMP &&
      (HEADLESS || cpuThrottle > 1 || r.longPaints / r.paints <= MAX_LONG_PAINT_RATIO)
  );
  pass(`hero-smoothness:${label}`, ok && errors.length === 0, { frames, down, up, errors });
  await context.close();
}

// ---------------------------------------------------------------- sections
async function checkSections(viewport, label) {
  const { page, context, errors } = await newPage(viewport);
  await page.goto(URL);
  await waitForLoaderGone(page);
  // Scroll the whole page first, so every reveal-on-scroll has played.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += viewport.height / 2) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  const ids = await page.evaluate(() => [...document.querySelectorAll("main section[id]")].map((s) => s.id));
  const shots = [];
  // Hero states: rest, mid (act two), end (act three).
  for (const [name, frac] of [["hero-start", 0], ["hero-mid", 0.45], ["hero-end", 0.95]]) {
    await page.evaluate((f) => window.scrollTo(0, window.innerHeight * 3.2 * f * (window.innerWidth < 821 ? 0.5625 : 1)), frac);
    await page.waitForTimeout(1300);
    const file = `${label}-${name}.png`;
    await page.screenshot({ path: path.join(OUT, file), caret: "initial" });
    shots.push(file);
  }
  for (const id of ids) {
    await page.evaluate((sid) => {
      const el = document.getElementById(sid);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40);
    }, id);
    await page.waitForTimeout(900);
    const file = `${label}-${id}.png`;
    await page.screenshot({ path: path.join(OUT, file), caret: "initial" });
    shots.push(file);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `${label}-footer.png`), caret: "initial" });
  shots.push(`${label}-footer.png`);
  // Nothing should poke out sideways on a phone.
  // clientWidth, not innerWidth: innerWidth includes the vertical scrollbar,
  // so a page exactly one scrollbar too wide would slip through.
  const overflowX = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  pass(`sections:${label}`, errors.length === 0 && overflowX <= 0, { sections: ids, overflowX, shots, errors });
  await context.close();
}

try {
  if (!ONLY || ONLY === "loader") await checkLoader();
  if (!ONLY || ONLY === "hero") {
    await checkHero(DESKTOP, "desktop", 1);
    await checkHero(DESKTOP, "desktop-4x-cpu", 4);
    await checkHero(PHONE, "phone-4x-cpu", 4);
  }
  if (!ONLY || ONLY === "sections") {
    await checkSections(DESKTOP, "desktop");
    await checkSections(PHONE, "phone");
  }
} finally {
  await browser.close();
  writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(`\n${failed ? "FAILED" : "ALL PASSED"} — report in ${OUT}`);
  process.exitCode = failed ? 1 : 0;
}
