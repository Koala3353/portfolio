"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue } from "motion/react";
import { ArrowCounterClockwise } from "@phosphor-icons/react/dist/ssr";
import { useMotionOk } from "@/lib/useMotionOk";
import Schema from "./Schema";
import SheetsFlat from "./SheetsFlat";

/** How long the mess stays up before it sorts itself, and how long the sorting takes (seconds). */
const HOLD = 0.8;
const BUILD = 2.6;
/** Below this width the piece sits under the text instead of beside it (.hero-grid in globals.css). */
const STACKED = "(width < 1024px)";

/**
 * The hero's signature piece: messy sheets that rebuild themselves into one linked database.
 * Beside the text (wide screens) it plays by itself, and hurries to the end if the visitor starts scrolling.
 * Under the text (phones, tablets, narrow windows) it follows the scroll and is always complete by the time
 * it reaches the middle of the screen. Either way nobody scrolls past the ending, and it never runs backwards.
 * The button plays it again. With reduced motion the finished database shows as a still.
 */
export default function HeroStage() {
  const moves = useMotionOk();
  const stage = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const [finished, setFinished] = useState(false);

  const play = (delay: number) => {
    run.current?.stop();
    run.current = animate(progress, 1, { duration: BUILD, delay, ease: "linear", onComplete: () => setFinished(true) });
  };

  useEffect(() => {
    const el = stage.current;
    if (!moves || !el) return;
    const root = document.documentElement;
    const stacked = matchMedia(STACKED);
    let seen = false;
    let started = false;
    let hurried = false;
    let reached = 0;

    const tryStart = () => {
      if (stacked.matches || started || !seen || root.hasAttribute("data-boot")) return;
      started = true;
      play(HOLD);
    };
    const onScroll = () => {
      if (reached >= 1) return;
      if (!stacked.matches) {
        if (!started || hurried || scrollY < 40) return;
        hurried = true;
        reached = 1;
        run.current?.stop();
        run.current = animate(progress, 1, { duration: Math.max(0.2, 1.1 * (1 - progress.get())), ease: "linear", onComplete: () => setFinished(true) });
        return;
      }
      const box = el.getBoundingClientRect();
      const top = box.top + scrollY;
      const from = Math.max(0, top + box.height * 0.35 - innerHeight);
      const to = Math.max(from + 120, top + box.height / 2 - innerHeight / 2);
      const next = Math.min(1, Math.max(0, (scrollY - from) / (to - from)));
      if (next <= reached) return;
      reached = next;
      run.current?.stop();
      run.current = animate(progress, next, {
        type: "spring",
        stiffness: 220,
        damping: 32,
        onComplete: () => next >= 1 && setFinished(true),
      });
    };

    const io = new IntersectionObserver(([e]) => {
      // Most of it showing, or it fills most of a short screen.
      seen = e.intersectionRatio >= 0.85 || e.intersectionRect.height >= innerHeight * 0.6;
      tryStart();
    }, { threshold: [0.25, 0.4, 0.55, 0.7, 0.85, 1] });
    io.observe(el);
    const mo = new MutationObserver(tryStart);
    mo.observe(root, { attributes: true, attributeFilter: ["data-boot"] });
    addEventListener("scroll", onScroll, { passive: true });
    stacked.addEventListener("change", tryStart);
    onScroll();
    return () => {
      io.disconnect();
      mo.disconnect();
      removeEventListener("scroll", onScroll);
      stacked.removeEventListener("change", tryStart);
      run.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moves]);

  const replay = () => {
    setFinished(false);
    run.current?.stop();
    run.current = animate(progress, 0, { duration: 0.7, ease: "easeInOut", onComplete: () => play(0.5) });
  };

  return (
    <div ref={stage} className="hero-stage" data-still={moves ? undefined : ""} data-done={finished ? "" : undefined}>
      <Schema className="hero-still" />
      <SheetsFlat progress={progress} />
      <button type="button" className="hero-toggle" onClick={replay} disabled={!finished}>
        <ArrowCounterClockwise aria-hidden className="size-4" />
        Play it again
      </button>
    </div>
  );
}
