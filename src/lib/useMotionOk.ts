"use client";

import { useSyncExternalStore } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";
/** Phones held sideways: too short for a pinned slide. Below any upright phone, so a hiding toolbar never flips it. */
const SHORT = "(max-height: 439px)";

function useMedia(queries: string[], server: boolean) {
  return useSyncExternalStore(
    (cb) => {
      const mqs = queries.map((q) => matchMedia(q));
      mqs.forEach((m) => m.addEventListener("change", cb));
      return () => mqs.forEach((m) => m.removeEventListener("change", cb));
    },
    () => !new URLSearchParams(location.search).has("flat") && !queries.some((q) => matchMedia(q).matches),
    () => server,
  );
}

const MOTION = [REDUCE];
/** The smallest phones (first iPhone SE), where a slide would not fit. */
const TINY = "(max-width: 359px) and (max-height: 599px)";
const PINNED = [REDUCE, SHORT, TINY];

/** Whether scroll-driven pieces may move at all. True on phones; false with reduced motion (or ?flat). */
export const useMotionOk = () => useMedia(MOTION, true);

/** Whether a section may pin itself and play as slides. Starts false, so the server sends the plain list. */
export const usePinOk = () => useMedia(PINNED, false);

const PHONE = "(max-width: 699px)";
/** Phone width. Starts false, so the server sends the wide version. */
export const usePhone = () =>
  useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(PHONE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia(PHONE).matches,
    () => false,
  );

/** Whether content may tilt, slide or fade with the scroll. On every screen size; false with reduced motion (or ?flat). */
export const useScrollFx = () => useMedia(MOTION, true);

const DRIFTS = [REDUCE, "(min-width: 640px)"];
/** Whether a phone row may drift by itself. False from tablets up, where the same cards sit in a grid. */
export const useDriftOk = () => useMedia(DRIFTS, false);
const DRIFTS_WIDE = [REDUCE, "(min-width: 1024px)"];
/** The same, for rows that keep drifting on tablets and only settle on laptops. */
export const useWideDriftOk = () => useMedia(DRIFTS_WIDE, false);
