"use client";

import { motion, motionValue, useTransform, type MotionValue } from "motion/react";

/*
  The "after" state of the hero piece: a small relational database. Four tables, linked by their keys,
  with one query across all of them. `p` runs 0 to 1 and builds it up: tables, then links, then the query.
  Without `p` it is a finished still. The rows are illustrative. Colours come from the theme tokens.
*/

type Col = [name: string, type: string, key?: "pk" | "fk"];
type Table = { name: string; x: number; y: number; cols: Col[] };

export const VIEW = { w: 440, h: 392 };
const TW = 176;
const HEAD = 28;
const ROW = 22;

export const TABLES: Table[] = [
  { name: "cafes", x: 18, y: 48, cols: [["id", "uuid", "pk"], ["name", "text"], ["city", "text"]] },
  { name: "orders", x: 246, y: 48, cols: [["id", "uuid", "pk"], ["cafe_id", "uuid", "fk"], ["product_id", "uuid", "fk"], ["tins", "int"], ["status", "text"]] },
  { name: "stock", x: 18, y: 220, cols: [["product_id", "uuid", "fk"], ["on_hand", "int"], ["updated_at", "time"]] },
  { name: "products", x: 246, y: 220, cols: [["id", "uuid", "pk"], ["grade", "text"], ["price", "numeric"]] },
];
export const tableHeight = (t: Table) => HEAD + t.cols.length * ROW + 6;
export const TABLE_W = TW;

/** Links between key columns, drawn at right angles. */
const LINKS = [
  "M194 87H220V109H246", // cafes.id to orders.cafe_id
  "M246 131H228V259H246", // orders.product_id to products.id
  "M194 259H246", // stock.product_id to products.id
];

const done = motionValue(1);

export default function Schema({ p = done, className }: { p?: MotionValue<number>; className?: string }) {
  const frame = useTransform(p, [0.3, 0.55], [0, 1]);
  const link = useTransform(p, [0.66, 0.86], [0, 1]);
  const query = useTransform(p, [0.84, 0.96], [0, 1]);
  const queryY = useTransform(p, [0.84, 1], [10, 0]);

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className={className}
      role="img"
      aria-label="Illustration: messy spreadsheets rebuilt as one database, with cafés, orders, stock and products linked together"
    >
      <motion.g style={{ opacity: frame }}>
        <rect x="1" y="1" width={VIEW.w - 2} height={VIEW.h - 2} rx="16" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
        <path d={`M1 34H${VIEW.w - 1}`} stroke="var(--line)" />
        <ellipse cx="22" cy="14" rx="6" ry="2.6" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
        <path d="M16 14v8c0 1.5 2.7 2.6 6 2.6s6-1.1 6-2.6v-8M16 18c0 1.5 2.7 2.6 6 2.6s6-1.1 6-2.6" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="38" y="22" className="schema-t" fill="var(--fg)">one database</text>
        <text x={VIEW.w - 18} y="22" textAnchor="end" className="schema-t" fill="var(--good)">● in sync</text>
      </motion.g>

      {LINKS.map((d) => (
        <g key={d}>
          <motion.path d={d} fill="none" stroke="var(--accent)" strokeWidth="1.75" strokeLinejoin="round" style={{ pathLength: link, opacity: link }} />
          <motion.path d={d} className="schema-pulse" pathLength={100} fill="none" stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" style={{ opacity: query }} />
        </g>
      ))}

      {TABLES.map((t, i) => (
        <TableNode key={t.name} t={t} i={i} p={p} />
      ))}

      <motion.g style={{ opacity: query, y: queryY }}>
        <rect x="18" y="338" width={VIEW.w - 36} height="38" rx="9" fill="var(--surface-2)" stroke="var(--line)" />
        <text x="32" y="362" className="schema-t">
          <tspan fill="var(--accent)">SELECT</tspan>
          <tspan fill="var(--fg)"> everything </tspan>
          <tspan fill="var(--accent)">FROM</tspan>
          <tspan fill="var(--fg)"> one_place;</tspan>
        </text>
        <text x={VIEW.w - 32} y="362" textAnchor="end" className="schema-t" fill="var(--good)">0 errors</text>
      </motion.g>
    </svg>
  );
}

function TableNode({ t, i, p }: { t: Table; i: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [0.48 + i * 0.03, 0.6 + i * 0.03], [0, 1]);
  return (
    <motion.g style={{ opacity }}>
      <rect x={t.x} y={t.y} width={TW} height={tableHeight(t)} rx="9" fill="var(--surface)" stroke="var(--subtle)" strokeOpacity="0.5" />
      <path d={`M${t.x} ${t.y + HEAD}V${t.y + 9}a9 9 0 0 1 9-9h${TW - 18}a9 9 0 0 1 9 9V${t.y + HEAD}z`} fill="var(--mark)" />
      <text x={t.x + 11} y={t.y + 19} className="schema-t" fontWeight="600" fill="var(--mark-fg)">{t.name}</text>
      {t.cols.map(([name, type, key], r) => {
        const y = t.y + HEAD + r * ROW + 15;
        return (
          <g key={name}>
            {key && <circle cx={t.x + 14} cy={y - 4} r="3" fill={key === "pk" ? "var(--accent)" : "none"} stroke="var(--accent)" strokeWidth="1.5" />}
            <text x={t.x + 25} y={y} className="schema-t" fill={key ? "var(--fg)" : "var(--muted)"}>{name}</text>
            <text x={t.x + TW - 11} y={y} textAnchor="end" className="schema-t" fill="var(--subtle)">{type}</text>
          </g>
        );
      })}
    </motion.g>
  );
}
