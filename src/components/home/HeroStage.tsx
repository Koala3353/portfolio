"use client";

import type { MotionValue } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import Schema from "./Schema";
import SheetsFlat from "./SheetsFlat";

/**
 * The hero's signature piece: messy sheets that come together into one linked database as the visitor scrolls.
 * HomeHero owns the scroll and hands over `progress`. With reduced motion the finished database shows as a still.
 */
export default function HeroStage({ progress, moves, done }: { progress: MotionValue<number>; moves: boolean; done: boolean }) {
  return (
    <div className="hero-stage" data-still={moves ? undefined : ""} data-done={done ? "" : undefined}>
      <Schema className="hero-still" />
      <SheetsFlat progress={progress} />
      <p className="hero-hint" aria-hidden="true">
        Scroll to sort them out <ArrowDown className="size-4" />
      </p>
    </div>
  );
}
