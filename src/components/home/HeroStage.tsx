"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion } from "motion/react";
import { Rows, Shuffle } from "@phosphor-icons/react/dist/ssr";
import { useMotionOk } from "@/lib/useMotionOk";
import { useRich3D } from "@/lib/useRich3D";
import SheetsFlat from "./SheetsFlat";
import SheetsStill from "./SheetsStill";

// three.js lives only in this chunk, fetched after the page has loaded and gone idle.
const SheetsScene = dynamic(() => import("./SheetsScene"), { ssr: false });

/**
 * The hero's signature piece: messy sheets that sort themselves as you scroll, or when you press the button.
 * It starts as SheetsFlat (SVG and CSS, messy from the first paint), which is all that phones get.
 * On larger screens with WebGL, the three.js scene loads once the browser is idle and takes over.
 * With reduced motion the finished table shows as a still. Scroll is only read, never held.
 */
export default function HeroStage() {
  const rich = useRich3D();
  const moves = useMotionOk();
  const reduce = useReducedMotion() ?? false;
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const flat = useMotionValue(0);
  const [load, setLoad] = useState(false);
  const [live, setLive] = useState(false);
  const [visible, setVisible] = useState(true);
  const [manual, setManual] = useState<null | 0 | 1>(null);
  const [sorted, setSorted] = useState(false);
  const manualRef = useRef(manual);
  useEffect(() => {
    manualRef.current = manual;
  }, [manual]);

  // Wait for the load event and an idle moment, so text and images always come first.
  useEffect(() => {
    if (!rich) return;
    let cancelled = false;
    const go = () => {
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(() => !cancelled && setLoad(true));
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", go);
    };
  }, [rich]);

  // Scroll drives progress. On tablets and up the sheets sort over the first 45% of a screen.
  // On phones, where they sit below the text, they stay messy until they are properly in view, and finish near the middle.
  useEffect(() => {
    if (!moves) return;
    let start = 0;
    let length = 1;
    const measure = () => {
      const vh = window.innerHeight;
      let top = 0;
      for (let el: HTMLElement | null = stage.current; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      const middle = top + (stage.current?.offsetHeight ?? 0) / 2;
      const phone = window.innerWidth < 640;
      start = phone ? Math.max(0, middle - vh * 0.7) : 0;
      length = vh * (start > 0 ? 0.36 : 0.45);
    };
    const onScroll = () => {
      if (manualRef.current !== null) return;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / length));
      progress.current = p;
      flat.set(p);
      setSorted((s) => (s === p > 0.5 ? s : p > 0.5));
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [moves, flat]);

  // Stop drawing while the hero is off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || !load) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  const toggle = () => {
    const next = sorted ? 0 : 1;
    setManual(next);
    setSorted(next === 1);
    progress.current = next;
    flat.set(next);
  };

  const showScene = rich && load;

  return (
    <div ref={stage} className="hero-stage" data-live={showScene && live ? "" : undefined} data-still={moves ? undefined : ""}>
      <SheetsStill className="hero-still" />
      <SheetsFlat progress={flat} />
      {showScene && <SheetsScene progress={progress} reduce={reduce} active={visible} onReady={() => setLive(true)} />}
      <button type="button" className="hero-toggle" onClick={toggle} aria-pressed={sorted}>
        {sorted ? <Shuffle aria-hidden className="size-4" /> : <Rows aria-hidden className="size-4" />}
        {sorted ? "Mess them up again" : "Sort the sheets"}
      </button>
    </div>
  );
}
