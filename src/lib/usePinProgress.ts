"use client";

import { useEffect, useRef } from "react";

/** The scroll finishes the piece a little before its panel lets go, so the ending gets a moment on screen. */
const HOLD = 0.86;

/**
 * Reports 0 to 1 as the page scrolls past a tall track whose panel (its first child) sticks to the screen.
 * Follows the scroll both ways and never holds it. A track with no spare height is read as it crosses the
 * screen instead, so the same piece works where nothing is pinned. Pass a new `key` when `track` starts
 * returning a different element, and it is measured again straight away.
 */
export function usePinProgress(track: () => HTMLElement | null, on: boolean, report: (p: number) => void, key?: unknown) {
  const latest = useRef({ track, report });
  useEffect(() => { latest.current = { track, report }; });

  useEffect(() => {
    if (!on) return;
    const read = () => {
      const el = latest.current.track();
      const pin = el?.firstElementChild as HTMLElement | null | undefined;
      if (!el || !pin) return;
      const box = el.getBoundingClientRect();
      const spare = box.height - pin.offsetHeight;
      const p =
        spare > 100
          ? ((parseFloat(getComputedStyle(pin).top) || 0) - box.top) / (spare * HOLD)
          : (innerHeight * 0.85 - box.top) / (box.height * 0.85);
      latest.current.report(Math.min(1, Math.max(0, p)));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, [on, key]);
}

