# Layers Cake Bakery

Marketing site for Layers, with a scroll-scrubbed cake sequence in the hero.
Next.js (App Router) + Tailwind, GSAP ScrollTrigger for the scroll animation,
and Lenis for smooth scrolling.

## Develop

```bash
npm run dev
```

All copy, prices and contact details live in [`src/content/site.ts`](src/content/site.ts).
Menu card images in `public/menu/` are placeholders cropped from the hero
footage; swap them for real photos of each flavour.

## Hero frames

The cake sequence is generated from `source-media/cake-sequence-source.mp4`:

```bash
npm run frames
```

This writes transparent WebP frames to `public/frames/` (desktop, 1152×648)
and `public/frames-mobile/` (960×540). The page decodes the whole sequence
behind the loading screen, so scrolling never waits on a frame; see
[`src/lib/frames.ts`](src/lib/frames.ts).

## Playwright harness

With the dev server running on port 3100 (`npx next dev -p 3100`):

```bash
npm run harness                        # everything
npm run harness -- --only hero         # loader | hero | sections
npm run harness -- --url https://...   # any deployment
```

- **loader**: the wordmark shows, and the cake is already drawn when the curtain lifts.
- **hero**: scrolls the hero down and back up with real wheel input, on desktop,
  desktop at 4× CPU throttle, and a phone. Fails if the cake skips more than
  4 frames in a paint, if frames go missing, or (unthrottled) if paints are slow.
- **sections**: screenshots every section at desktop and phone sizes, and fails
  on console errors or sideways overflow.

Screenshots and `report.json` land in `harness-output/`. The browser runs headed
with its window off-screen, because headless Chromium renders on the CPU and
makes every page's paint timings look terrible. Pass `--headless` to run in CI;
paint timing is then reported but not graded.
