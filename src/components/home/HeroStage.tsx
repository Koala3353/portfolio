"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue } from "motion/react";
import { ArrowCounterClockwise } from "@phosphor-icons/react/dist/ssr";
import { useMotionOk } from "@/lib/useMotionOk";
import Schema from "./Schema";
import SheetsFlat from "./SheetsFlat";

/** How long the mess stays up before it sorts itself, and how long the sorting takes (seconds). */
const HOLD = 1.1;
const BUILD = 3;

/**
 * The hero's signature piece: messy sheets that rebuild themselves into one linked database.
 * It plays by itself once it is on screen and the loading screen has gone, so nobody can scroll past
 * the ending. The button plays it again. With reduced motion the finished database shows as a still.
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
    let seen = false;
    let started = false;
    const tryStart = () => {
      if (started || !seen || root.hasAttribute("data-boot")) return;
      started = true;
      play(HOLD);
    };
    const io = new IntersectionObserver(([e]) => {
      // Most of it showing, or it fills most of a short screen (a phone held sideways).
      seen = e.intersectionRatio >= 0.85 || e.intersectionRect.height >= innerHeight * 0.6;
      tryStart();
    }, { threshold: [0.25, 0.4, 0.55, 0.7, 0.85, 1] });
    io.observe(el);
    const mo = new MutationObserver(tryStart);
    mo.observe(root, { attributes: true, attributeFilter: ["data-boot"] });
    return () => {
      io.disconnect();
      mo.disconnect();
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
