"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import Schema, { TABLES, TABLE_W, VIEW, tableHeight } from "./Schema";

/*
  The hero piece: five messy sheets that each become a table in one linked database.
  Plain SVG and CSS transforms, so it is there from the first paint and sharp at any size.
  `progress`: 0 messy, 1 a working database.
*/

type Pose = { x: number; y: number; rx: number; ry: number; rz: number };

/** Where each messy sheet starts (percent of the stage, degrees). */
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

/** Where a sheet flies to: the table it turns into. The last sheet has none and folds into the middle. */
function landing(n: number) {
  const t = TABLES[n];
  if (!t) return { x: 0, y: 0, scale: 0.3 };
  return {
    x: ((t.x + TABLE_W / 2) / VIEW.w - 0.5) * 100,
    y: ((t.y + tableHeight(t) / 2) / VIEW.h - 0.5) * 100,
    scale: TABLE_W / VIEW.w,
  };
}

function Layer({ n, p }: { n: number; p: MotionValue<number> }) {
  const from = POSES[n];
  const to = landing(n);
  const span = [n * 0.03, 0.5 + n * 0.03];
  const ease = { ease: (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2) };
  const x = useTransform(p, span, [`${from.x}%`, `${to.x}%`], ease);
  const y = useTransform(p, span, [`${from.y}%`, `${to.y}%`], ease);
  const rotateX = useTransform(p, span, [from.rx, 0], ease);
  const rotateY = useTransform(p, span, [from.ry, 0], ease);
  const rotateZ = useTransform(p, span, [from.rz, 0], ease);
  const scale = useTransform(p, span, [0.7, to.scale], ease);
  const opacity = useTransform(p, [0.5 + n * 0.03, 0.62 + n * 0.03], [1, 0]);
  return (
    <motion.div className="sheet-layer" style={{ x, y, rotateX, rotateY, rotateZ, scale, opacity }}>
      <Sheet n={n} />
    </motion.div>
  );
}

export default function SheetsFlat({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="hero-flat">
      <Schema p={progress} className="schema" />
      {POSES.map((_, n) => (
        <Layer key={n} n={n} p={progress} />
      ))}
    </div>
  );
}
