"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";
import ProjectPeek from "@/components/projects/ProjectPeek";
import { useRich3D } from "@/lib/useRich3D";

export type Lane = {
  id: string;
  title: string;
  kicker: string;
  body: string;
  proof: string[];
  work: Project[];
};

const tones = ["sage", "slate", "clay"] as const;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The three lanes as file folders in sage, slate and clay. Each folder is a plain button
 * (aria-expanded / aria-controls). Opening one tips its front open, lifts the papers out and
 * unfolds that lane's proof and shipped work underneath. Project names open a preview window
 * before any link. Where rich 3D is off (small phones, reduced motion, no WebGL) the folders
 * stay flat and the panel just appears.
 */
export default function LaneFolders({ lanes }: { lanes: Lane[] }) {
  const rich = useRich3D();
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const panelId = `${base}-panel`;
  const lane = open === null ? null : lanes[open];

  return (
    <ul className={`folders mt-12 ${rich ? "folders-3d" : "folders-flat"}`}>
      {lanes.map((l, i) => {
        const isOpen = open === i;
        return (
          <li
            key={l.id}
            className="folder-cell"
            style={{ "--om": i * 2, "--od": i } as React.CSSProperties}
          >
            <button
              type="button"
              className="folder"
              data-tone={tones[i % tones.length]}
              data-open={isOpen ? "" : undefined}
              data-dim={open !== null && !isOpen ? "" : undefined}
              aria-expanded={isOpen}
              aria-label={`${l.title}: ${l.kicker}. ${l.work.length} projects`}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="folder-back" aria-hidden="true" />
              <span className="folder-papers" aria-hidden="true">
                <span className="folder-paper folder-paper-3" />
                <span className="folder-paper folder-paper-2" />
                <span className="folder-paper folder-paper-1">
                  {l.work.slice(0, 3).map((w) => (
                    <span key={w.slug} className="folder-paper-line">
                      {w.title}
                    </span>
                  ))}
                </span>
              </span>
              <span className="folder-front">
                <span className="folder-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="folder-title">{l.title}</span>
                <span className="folder-kicker">{l.kicker}</span>
                <span className="folder-cta" aria-hidden="true">
                  {isOpen ? "Close the folder" : `Open · ${l.work.length} projects`}
                </span>
              </span>
            </button>
          </li>
        );
      })}

      <li className="folder-panel-cell" style={{ "--om": open === null ? 99 : open * 2 + 1, "--od": 9 } as React.CSSProperties}>
        <div id={panelId} role="region" aria-label={lane ? `${lane.title}: proof and shipped work` : "Lane details"}>
          <AnimatePresence mode="wait" initial={false}>
            {lane && open !== null && (
              <motion.div
                key={lane.id}
                className="folder-panel"
                data-tone={tones[open % tones.length]}
                initial={reduce || !rich ? { opacity: 0 } : { opacity: 0, height: 0, y: -12 }}
                animate={reduce || !rich ? { opacity: 1 } : { opacity: 1, height: "auto", y: 0 }}
                exit={reduce || !rich ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.55, ease }}
              >
                <div className="folder-panel-inner">
                  <div>
                    <p className="status-line">
                      0{open + 1} · {lane.title}
                    </p>
                    <p className="mt-3 max-w-[48ch] text-lg leading-relaxed">{lane.body}</p>
                    <ul className="mt-6 grid gap-3">
                      {lane.proof.map((line, k) => (
                        <motion.li
                          key={line}
                          className="tick"
                          initial={reduce ? false : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.18 + k * 0.06, duration: 0.4, ease }}
                        >
                          {line}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="status-line">Shipped</p>
                    <ul className="mt-3 grid gap-2">
                      {lane.work.map((w, k) => (
                        <motion.li
                          key={w.slug}
                          initial={reduce ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.24 + k * 0.07, duration: 0.45, ease }}
                        >
                          <ProjectPeek project={w} className="shipped-card group">
                            <span className="min-w-0 text-left">
                              <span className="block font-display text-2xl leading-tight">{w.title}</span>
                              <span className="mt-1 block font-mono text-xs text-subtle">
                                {w.year} · {w.category}
                              </span>
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="size-5 shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                            />
                          </ProjectPeek>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <button type="button" className="folder-panel-close" onClick={() => setOpen(null)} aria-label="Close this lane">
                    <X aria-hidden className="size-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </li>
    </ul>
  );
}
