"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Rows, Shuffle } from "@phosphor-icons/react/dist/ssr";
import { useRich3D } from "@/lib/useRich3D";
import SheetsStill from "./SheetsStill";

// three.js lives only in this chunk, fetched after the page has loaded and gone idle.
const SheetsScene = dynamic(() => import("./SheetsScene"), { ssr: false });

/**
 * The hero's signature piece. Always starts as the still "after" drawing (no 3D code in the first paint).
 * Where rich 3D is allowed, the scene loads once the browser is idle and takes over: messy sheets
 * that sort themselves as you scroll, or when you press the button. Scroll is only read, never held.
 */
export default function HeroStage() {
  const rich = useRich3D();
  const reduce = useReducedMotion() ?? false;
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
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

  // Scroll drives progress: sorted after scrolling about 45% of the viewport. Passive, read-only.
  useEffect(() => {
    if (!load) return;
    const onScroll = () => {
      if (manualRef.current !== null) return;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.45)));
      progress.current = p;
      setSorted((s) => (s === p > 0.5 ? s : p > 0.5));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [load]);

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
  };

  const showScene = rich && load;

  return (
    <div ref={stage} className="hero-stage" data-live={showScene && live ? "" : undefined}>
      <SheetsStill className="hero-still" />
      {showScene && (
        <>
          <SheetsScene progress={progress} reduce={reduce} active={visible} onReady={() => setLive(true)} />
          {live && (
            <button type="button" className="hero-toggle" onClick={toggle} aria-pressed={sorted}>
              {sorted ? <Shuffle aria-hidden className="size-4" /> : <Rows aria-hidden className="size-4" />}
              {sorted ? "Mess them up again" : "Sort the sheets"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
