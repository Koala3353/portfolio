"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";
import ProjectPeek from "@/components/projects/ProjectPeek";

/**
 * "Problems I went looking for": each problem is set large, and as it scrolls to the middle of the screen
 * a line strikes through it and the fix rises in underneath. Under reduced motion both show at once.
 */
export default function ProblemStrike({ projects }: { projects: Project[] }) {
  return (
    <ol className="strike-list">
      {projects.map((p, i) => (
        <StrikeRow key={p.slug} project={p} index={i} />
      ))}
    </ol>
  );
}

function StrikeRow({ project: p, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const strike = useTransform(scrollYProgress, [0.35, 0.8], ["0% 2px", "100% 2px"]);
  const dim = useTransform(scrollYProgress, [0.35, 0.85], [1, 0.45]);
  const fixOpacity = useTransform(scrollYProgress, [0.55, 1], [0, 1]);
  const fixY = useTransform(scrollYProgress, [0.55, 1], [16, 0]);

  return (
    <li ref={ref} className="strike-row">
      <span className="strike-num">{String(index + 1).padStart(2, "0")}</span>
      <div className="strike-body">
      <div className="min-w-0">
        <p className="status-line">
          {p.title} · {p.year}
        </p>
        <motion.p className="strike-problem" style={reduce ? { opacity: 0.55 } : { opacity: dim }}>
          <motion.span className="strike-text" style={{ backgroundSize: reduce ? "100% 2px" : strike }}>
            {p.problem}
          </motion.span>
        </motion.p>
      </div>
        <motion.div className="strike-fix" style={reduce ? undefined : { opacity: fixOpacity, y: fixY }}>
          <p>{p.fix}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {p.result && (
              <span className="flex items-baseline gap-2 text-sm">
                <span className="mark tabular font-mono text-lg">{p.result}</span>
                <span className="text-muted">{p.resultLabel}</span>
              </span>
            )}
            <ProjectPeek project={p} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline">
              See {p.title} <ArrowRight aria-hidden className="size-4" />
            </ProjectPeek>
          </div>
        </motion.div>
      </div>
    </li>
  );
}
