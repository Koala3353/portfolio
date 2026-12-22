"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, GithubLogo, LockSimple } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";
import { basePath } from "@/lib/site";
import ProjectPeek from "@/components/projects/ProjectPeek";

const finePointer = "(hover: hover) and (pointer: fine)";

/**
 * The index view: one ruled row per project (mono year, serif title, category, link hints).
 * A row opens the project window first, never the link itself.
 * On mouse devices, hovering a row with a screenshot floats that screenshot beside the cursor;
 * the images are only requested on hover, so touch devices never load them.
 */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion() ?? false;
  const [fine, setFine] = useState(false);
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 380, damping: 34, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 34, mass: 0.4 });
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const mq = matchMedia(finePointer);
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const track = (e: React.MouseEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <>
      <ul
        ref={listRef}
        className="proj-list"
        onMouseMove={fine ? track : undefined}
        onMouseLeave={() => setHovered(null)}
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            id={p.slug}
            className="scroll-mt-28"
            onMouseEnter={fine ? () => setHovered(p.image ? p : null) : undefined}
            onClick={() => setHovered(null)}
          >
            <ProjectPeek project={p} className="proj-row group">
                <span className="proj-rail" data-first={i === 0 || projects[i - 1].year !== p.year ? "" : undefined}>
                  <span className="proj-rail-year">{p.year}</span>
                </span>
                <span className="proj-row-main">
                  <span className="proj-row-title">{p.title}</span>
                  <span className="proj-row-desc">{p.description}</span>
                  <span className="proj-row-cat-sm">{p.category}</span>
                </span>
                <span className="proj-row-cat">{p.category}</span>
                <span className="proj-row-links" aria-hidden="true">
                  {!p.github && !p.preview ? (
                    <LockSimple className="size-4" />
                  ) : (
                    <>
                      {p.github && <GithubLogo className="size-4" />}
                      {p.preview && <ArrowUpRight className="size-4" />}
                    </>
                  )}
                </span>
            </ProjectPeek>
          </li>
        ))}
      </ul>

      {fine && (
        <motion.div className="proj-float" style={{ left: sx, top: sy }} aria-hidden="true">
          <AnimatePresence mode="popLayout">
            {hovered?.image && (
              <motion.div
                key={hovered.slug}
                className="proj-float-card"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: reduce ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- requested on hover only */}
                <img src={`${basePath}${hovered.image}`} alt="" width={320} height={180} decoding="async" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
