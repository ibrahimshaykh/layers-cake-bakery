// Loads and decodes the hero's cake sequence, once, for the whole page.
//
// Every frame is decoded up front, behind the loading screen, and kept for
// the life of the page. That's the whole fix for the hero's stutter.
//
// The previous hero kept a sliding window of ~20 decoded frames and decoded
// the rest *during* the scroll, painting the nearest frame it had whenever
// the scroll got ahead. However well tuned, that means a fast scroll or a
// reversal shows the wrong frame for a moment and then snaps to the right
// one, which reads as a glitch. The reference site this page is modelled on
// does the simple thing instead: decode everything before the scroll can
// start, then the scroll only ever picks a frame that is already in memory.
//
// The memory budget matches the reference's: its 61 frames at 1024x768 are
// ~190MB decoded. Ours on desktop are 80 frames at 1152x648 (~239MB); on
// phones every second frame at 960x540 (~85MB), half the work and memory
// for a difference no one sees at phone sizes. The reference thins its
// mobile set the same way.

// Must match FORWARD_FRAMES in scripts/extract-frames.mjs.
export const SOURCE_FRAME_COUNT = 80;

// Kept in sync with the <link rel="preload" media=...> hints in app/layout.tsx.
export const SMALL_SCREEN_QUERY = "(max-width: 820px)";

export type FrameSource = ImageBitmap | HTMLImageElement;

export function isSmallScreen() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(SMALL_SCREEN_QUERY).matches
  );
}

function frameIndices(small: boolean) {
  const step = small ? 2 : 1;
  const out: number[] = [];
  for (let i = 0; i < SOURCE_FRAME_COUNT; i += step) out.push(i);
  // Always end on the real last frame, so the sequence finishes where the
  // video does whatever the step.
  if (out[out.length - 1] !== SOURCE_FRAME_COUNT - 1) out.push(SOURCE_FRAME_COUNT - 1);
  return out;
}

function frameUrl(index: number, small: boolean) {
  const n = String(index + 1).padStart(3, "0");
  return `${small ? "/frames-mobile" : "/frames"}/frame-${n}.webp`;
}

// Frames are stored at the size they're decoded at (see the sizes in
// scripts/extract-frames.mjs), so this is a plain decode with no resize.
// Resizing 1600px frames down at decode time used to add ~1.6s to the wait.
async function decodeFrame(url: string): Promise<FrameSource | null> {
  try {
    if (typeof createImageBitmap === "function") {
      const res = await fetch(url);
      if (!res.ok) return null;
      // An ImageBitmap is decoded once, off the main thread, and stays
      // decoded. A detached <img> can have its pixels discarded by the
      // browser, making a later drawImage pay for a fresh decode mid-scroll.
      return await createImageBitmap(await res.blob());
    }
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return img;
  } catch {
    return null;
  }
}

let pending: Promise<FrameSource[]> | null = null;

/**
 * Fetch and decode the whole sequence. Safe to call any number of times:
 * the first call starts the work, and every call gets the same promise.
 * Missing frames are dropped rather than failing the whole hero.
 */
export function loadFrames(): Promise<FrameSource[]> {
  if (pending) return pending;
  if (typeof window === "undefined") return Promise.resolve([]);
  const small = isSmallScreen();
  pending = Promise.all(frameIndices(small).map((i) => decodeFrame(frameUrl(i, small)))).then(
    (frames) => frames.filter((f): f is FrameSource => f !== null)
  );
  return pending;
}
