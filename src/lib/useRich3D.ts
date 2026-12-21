"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether to show the rich 3D versions of the hero piece and the lane doors.
 * False without WebGL, below 640px wide (small phones), and with prefers-reduced-motion,
 * and always false on the server, so the first paint is the still / flat version.
 */
const QUERIES = ["(prefers-reduced-motion: reduce)", "(max-width: 639px)"];

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl !== null) return webgl;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
}

function subscribe(cb: () => void) {
  const mqs = QUERIES.map((q) => matchMedia(q));
  mqs.forEach((m) => m.addEventListener("change", cb));
  return () => mqs.forEach((m) => m.removeEventListener("change", cb));
}

function read() {
  if (new URLSearchParams(location.search).has("flat")) return false;
  return !QUERIES.some((q) => matchMedia(q).matches) && hasWebGL();
}

export function useRich3D() {
  return useSyncExternalStore(subscribe, read, () => false);
}
