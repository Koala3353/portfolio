"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { useMotionValue } from "motion/react";
import { useMotionOk } from "@/lib/useMotionOk";
import { usePinProgress } from "@/lib/usePinProgress";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import BtnArrow from "@/components/ui/BtnArrow";
import CyclingWord from "./CyclingWord";
import Schema from "./Schema";
import MessySheets from "./MessySheets";
import HoverPreview from "./HoverPreview";
import HeroStage from "./HeroStage";
import { site } from "@/lib/site";
import { availability } from "@/data/services";

/** What Keene does, in the order it happens. Each phrase carries its own verb. */
const steps = ["spot what's broken", "pitch the fix", "lead the change"] as const;

/** Laptops and up, tall enough for the whole hero. Must match the media query on .hero in globals.css. */
const WHOLE = "(width >= 1024px) and (height >= 680px)";
const stepAt = (p: number) => (p < 0.3 ? 0 : p < 0.7 ? 1 : 2);

/**
 * The first screen: who Keene is and what he does. Each line rises in turn (40 ms apart) through CSS, so it
 * paints without waiting for React.
 *
 * Then the screen stays where it is while the visitor scrolls: the messy sheets come together into one
 * database, and the line under the name moves from spotting to pitching to leading along with them.
 * Laptops hold the whole hero. Phones and tablets, where the two do not fit on one screen, hold the drawing
 * on a screen of its own after the text.
 */
export default function HomeHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const moves = useMotionOk();
  const whole = useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(WHOLE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia(WHOLE).matches,
    () => true,
  );
  const progress = useMotionValue(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  usePinProgress(() => (whole ? section.current : stage.current), moves, (p) => {
    progress.set(p);
    setStep(stepAt(p));
    setDone(p >= 1);
  }, whole);

  return (
    <section ref={section} aria-labelledby="home-title" className="hero" data-still={moves ? undefined : ""}>
      <div className="hero-pin">
        <div className="container-page">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 id="home-title" className="hero-name rise" style={{ "--i": 0 } as React.CSSProperties}>
                Keene Brigado
              </h1>
              <p className="hero-role rise" style={{ "--i": 1 } as React.CSSProperties}>
                <span>I </span>
                <CyclingWord words={steps} index={whole ? step : undefined} />
              </p>
              <p className="hero-intro rise" style={{ "--i": 2 } as React.CSSProperties}>
                I joined <span className="mark whitespace-nowrap">Ritual Matcha</span> as an intern and saw that the{" "}
                <HoverPreview visual={<MessySheets className="peek-visual" />} caption="Before: copies of the same sheet that disagree">
                  <span className="em-serif hero-em">spreadsheets</span>
                </HoverPreview>{" "}
                it ran on wouldn&apos;t last another year. So I proposed{" "}
                <HoverPreview visual={<Schema className="peek-visual" />} caption="After: one database everyone works from">
                  one database
                </HoverPreview>
                , and the founders put me in charge of it. Now I&apos;m their Business Systems Consultant, and that system runs a
                supplier to <span className="mark whitespace-nowrap">500+ cafés</span> in the Philippines.
              </p>
              <div className="hero-actions rise" style={{ "--i": 3 } as React.CSSProperties}>
                <Link href="/contact" className="btn btn-primary">
                  Get in touch
                  <BtnArrow />
                </Link>
                <a href={site.resume} download className="btn btn-secondary">
                  <DownloadSimple aria-hidden className="size-4" />
                  Download résumé
                </a>
              </div>
              <p className="hero-avail rise" style={{ "--i": 4 } as React.CSSProperties}>
                {availability.short}.{" "}
                <Link href="/services#availability" className="link-underline">
                  Hours and details
                </Link>
              </p>
            </div>

            <div ref={stage} className="hero-stage-col">
              <div className="hero-stage-pin">
                <HeroStage progress={progress} moves={moves} done={done} />
                <p className="hero-step" aria-hidden="true">
                  <span>I </span>
                  <CyclingWord words={steps} index={step} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
