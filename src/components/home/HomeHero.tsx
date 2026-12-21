"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import BtnArrow from "@/components/ui/BtnArrow";
import CyclingWord from "./CyclingWord";
import HoverPreview from "./HoverPreview";
import HeroStage from "./HeroStage";
import { useManilaClock } from "@/lib/useManilaClock";
import { heroStack } from "@/data/home";
import { lookingFor } from "@/data/services";
import { site } from "@/lib/site";

const lanes = ["business systems", "operations", "automation"] as const;

/**
 * The first screen: who Keene is and what he does, readable before any 3D code loads.
 * Each line rises in turn (40 ms apart) through CSS, so it paints without waiting for React.
 */
export default function HomeHero() {
  const clock = useManilaClock();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Parallax as the hero scrolls away: the copy drifts up faster than the page, the sheets lag behind.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyFade = useTransform(scrollYProgress, [0.35, 1], [1, 0.4]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={ref} aria-labelledby="home-title" className="hero">
      <div className="container-page">
        <p className="hero-strip rise" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="flex items-center gap-2.5">
            <span className="live-dot" aria-hidden="true" />
            <span>{lookingFor.headline.replace(/\.$/, "")}</span>
          </span>
          <span className="hero-strip-sep" aria-hidden="true" />
          <span className="whitespace-nowrap">
            Manila, UTC+8
            {clock && (
              <>
                {" · "}
                <time suppressHydrationWarning>{clock}</time>
              </>
            )}
          </span>
        </p>

        <div className="hero-grid">
          <motion.div className="hero-copy" style={reduce ? undefined : { y: copyY, opacity: copyFade }}>
            <h1 id="home-title" className="hero-name rise" style={{ "--i": 1 } as React.CSSProperties}>
              Keene Brigado
            </h1>
            <p className="hero-role rise" style={{ "--i": 2 } as React.CSSProperties}>
              <span>I fix </span>
              <CyclingWord words={lanes} />
            </p>
            <p className="hero-intro rise" style={{ "--i": 3 } as React.CSSProperties}>
              I fix the{" "}
              <HoverPreview src="/projects/he-venue-explorer.jpg" caption="HE Venue Explorer, one of my builds">
                systems
              </HoverPreview>{" "}
              businesses run on, usually the ones held together by{" "}
              <HoverPreview src="/projects/kandama-market-entry-model.jpg" caption="A market-entry model I built">
                <span className="em-serif hero-em">spreadsheets</span>
              </HoverPreview>
              . Business Systems Consultant at <span className="mark whitespace-nowrap">Ritual Matcha</span>, which supplies matcha to{" "}
              <span className="mark whitespace-nowrap">500+ cafés</span> in the Philippines.
            </p>
            <ul className="hero-stack rise" style={{ "--i": 4 } as React.CSSProperties} aria-label="Tools I use most">
              {heroStack.map((s) => (
                <li key={s} className="pill-mono">
                  {s}
                </li>
              ))}
            </ul>
            <div className="hero-actions rise" style={{ "--i": 5 } as React.CSSProperties}>
              <Link href="/contact" className="btn btn-primary">
                Get in touch
                <BtnArrow />
              </Link>
              <a href={site.resume} download className="btn btn-secondary">
                <DownloadSimple aria-hidden className="size-4" />
                Download résumé
              </a>
            </div>
          </motion.div>

          <motion.div className="hero-stage-col" style={reduce ? undefined : { y: stageY }}>
            <HeroStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
