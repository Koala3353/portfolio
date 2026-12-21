"use client";

import { useSyncExternalStore } from "react";
import { basePath } from "@/lib/site";

const COLS = ["A", "B", "C", "D", "E"];
const ROWS = 6;
const BROKEN = { r: 3, c: 2 };
const widths = [62, 44, 70, 38, 55, 48, 66, 40, 58, 50, 35, 72, 45, 60, 52, 41, 68, 47, 57, 39, 63, 49, 54, 43, 61, 46, 67, 42, 59, 51];

const subscribe = () => () => {};
const readPath = () => {
  const p = location.pathname.replace(basePath, "") || "/";
  return p.length > 28 ? `${p.slice(0, 27)}…` : p;
};

/** The 404 visual: a small sheet whose formula looks up the address the visitor asked for and returns #REF!. */
export default function BrokenSheet() {
  const path = useSyncExternalStore(subscribe, readPath, () => "/this-page");
  return (
    <figure className="bsheet" aria-label={`A spreadsheet formula looking up ${path} and returning a #REF! error`}>
      <div className="bsheet-bar">
        <span className="bsheet-ref">C4</span>
        <span className="bsheet-fx">fx</span>
        <code className="bsheet-formula">
          =LOOKUP(&quot;{path}&quot;, site)
        </code>
      </div>
      <div className="bsheet-grid" aria-hidden="true">
        <span className="bsheet-corner" />
        {COLS.map((c) => (
          <span key={c} className="bsheet-head">
            {c}
          </span>
        ))}
        {Array.from({ length: ROWS }, (_, r) => (
          <Row key={r} r={r} />
        ))}
      </div>
      <figcaption className="bsheet-note">
        <span className="bsheet-dot" /> 1 broken reference: no page lives at this address.
      </figcaption>
    </figure>
  );
}

function Row({ r }: { r: number }) {
  return (
    <>
      <span className="bsheet-num">{r + 1}</span>
      {COLS.map((_, c) => {
        const broken = r === BROKEN.r && c === BROKEN.c;
        return (
          <span key={c} className="bsheet-cell" data-broken={broken || undefined} data-row={r}>
            {broken ? "#REF!" : <i style={{ width: `${widths[(r * COLS.length + c) % widths.length]}%` }} />}
          </span>
        );
      })}
    </>
  );
}
