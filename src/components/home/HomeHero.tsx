"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";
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

/**
 * The first screen: who Keene is and what he does, readable before any 3D code loads.
 * Each line rises in turn (40 ms apart) through CSS, so it paints without waiting for React.
 */
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const fx = useScrollFx();
  // Parallax as the hero scrolls away: the copy drifts up faster than the page, the sheets lag behind.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyFade = useTransform(scrollYProgress, [0.35, 1], [1, 0.4]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section ref={ref} aria-labelledby="home-title" className="hero">
      <div className="container-page">
        <div className="hero-grid">
          <motion.div className="hero-copy" style={fx ? { y: copyY, opacity: copyFade } : { y: 0, opacity: 1 }}>
            <h1 id="home-title" className="hero-name rise" style={{ "--i": 0 } as React.CSSProperties}>
              Keene Brigado
            </h1>
            <p className="hero-role rise" style={{ "--i": 1 } as React.CSSProperties}>
              <span>I </span>
              <CyclingWord words={steps} />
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
          </motion.div>

          <motion.div className="hero-stage-col" style={{ y: fx ? stageY : 0 }}>
            <HeroStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
