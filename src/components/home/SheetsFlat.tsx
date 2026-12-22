"use client";

import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import SheetsStill from "./SheetsStill";

/*
  The hero piece without three.js: five messy sheets that slide, straighten and merge into the clean table.
  It is plain SVG and CSS transforms, so it is there from the first paint and light enough for phones.
  Larger screens swap in the WebGL scene on top once that has loaded. `progress`: 0 messy, 1 sorted.
*/

type Pose = { x: number; y: number; rx: number; ry: number; rz: number };

/** Same arrangement as the WebGL scene (percent of the stage, degrees). */
const POSES: Pose[] = [
  { x: -15, y: -17, rx: 8, ry: 22, rz: -9 },
  { x: 15, y: -13, rx: -10, ry: -18, rz: 7 },
  { x: -12, y: 15, rx: 12, ry: 14, rz: 11 },
  { x: 14, y: 13, rx: -6, ry: -12, rz: -12 },
  { x: 0, y: -1, rx: 5, ry: 6, rz: 4 },
];

const TABS = ["PO tracker OLD", "FINAL_v3", "copy of copy", "Sheet1 (2)", "Inventory - DO NOT EDIT"];

/** Cells that hold an error or a highlight, per sheet: [row, column, text]. An empty text is a highlight. */
const FLAGS: [number, number, string][][] = [
  [[1, 1, "#REF!"], [4, 0, ""]],
  [[0, 3, "#N/A"], [3, 2, ""], [5, 3, "#REF!"]],
  [[5, 0, "#REF!"], [2, 1, ""], [6, 2, "#N/A"]],
  [[6, 3, "#N/A"], [4, 3, "#REF!"], [1, 2, ""]],
  [[1, 2, "#REF!"], [3, 0, ""], [4, 3, "#N/A"], [6, 1, "#REF!"]],
];

function Sheet({ n }: { n: number }) {
  // Uneven columns, a little different on every sheet.
  const cols = [0, 92 + ((n * 23) % 40), 210 + ((n * 31) % 44), 318 + ((n * 17) % 36), 440];
  return (
    <svg viewBox="0 0 440 330" className="sheet-svg" aria-hidden="true">
      <rect x="1" y="1" width="438" height="328" rx="8" fill="var(--surface)" stroke="var(--subtle)" strokeOpacity="0.55" strokeWidth="2" />
      <path d="M1 9a8 8 0 0 1 8-8h422a8 8 0 0 1 8 8v25H1z" fill="var(--surface-2)" />
      <text x="14" y="23" fontFamily="var(--font-mono)" fontSize="13" fill="var(--muted)">
        {TABS[n]}
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const y = 34 + r * 42;
          const w = cols[c + 1] - cols[c];
          const flag = FLAGS[n].find(([fr, fc]) => fr === r && fc === c);
          if (flag?.[2]) {
            return (
              <g key={`${r}-${c}`}>
                <rect x={cols[c]} y={y} width={w} height="42" fill="var(--bad)" opacity="0.18" />
                <text x={cols[c] + 10} y={y + 27} fontFamily="var(--font-mono)" fontSize="15" fontWeight="600" fill="var(--bad)">
                  {flag[2]}
                </text>
              </g>
            );
          }
          const len = 0.35 + ((n * 5 + r * 7 + c * 11) % 9) / 16;
          return (
            <g key={`${r}-${c}`}>
              {flag && <rect x={cols[c]} y={y} width={w} height="42" fill="var(--mark)" opacity="0.5" />}
              <rect x={cols[c] + 10} y={y + 17} width={(w - 20) * len} height="8" rx="2" fill="var(--fg)" opacity={r === 0 ? 0.5 : 0.22} />
            </g>
          );
        }),
      )}
      <path
        d={[1, 2, 3].map((c) => `M${cols[c]} 34V329`).join("") + [0, 1, 2, 3, 4, 5, 6].map((r) => `M1 ${34 + r * 42}H439`).join("")}
        stroke="var(--line)"
        fill="none"
      />
    </svg>
  );
}

function Layer({ n, t }: { n: number; t: MotionValue<number> }) {
  const p = POSES[n];
  const x = useTransform(t, [0, 1], [`${p.x}%`, "0%"]);
  const y = useTransform(t, [0, 1], [`${p.y}%`, "0%"]);
  const rotateX = useTransform(t, [0, 1], [p.rx, 0]);
  const rotateY = useTransform(t, [0, 1], [p.ry, 0]);
  const rotateZ = useTransform(t, [0, 1], [p.rz, 0]);
  const scale = useTransform(t, [0, 1], [0.7, 0.94]);
  const opacity = useTransform(t, [0.7, 0.95], [1, 0]);
  return (
    <motion.div className="sheet-layer" style={{ x, y, rotateX, rotateY, rotateZ, scale, opacity }}>
      <Sheet n={n} />
    </motion.div>
  );
}

export default function SheetsFlat({ progress }: { progress: MotionValue<number> }) {
  const t = useSpring(progress, { stiffness: 130, damping: 24, mass: 0.5 });
  const cleanOpacity = useTransform(t, [0.6, 0.9], [0, 1]);
  const cleanScale = useTransform(t, [0.6, 1], [0.86, 1]);
  return (
    <div className="hero-flat">
      {POSES.map((_, n) => (
        <Layer key={n} n={n} t={t} />
      ))}
      <motion.div className="sheet-layer" style={{ opacity: cleanOpacity, scale: cleanScale }}>
        <SheetsStill className="sheet-svg" />
      </motion.div>
    </div>
  );
}
