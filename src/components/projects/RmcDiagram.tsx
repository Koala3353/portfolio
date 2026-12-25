"use client";

import { useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { useMotionOk } from "@/lib/useMotionOk";
import { usePinProgress } from "@/lib/usePinProgress";

/**
 * Before and after of Ritual Matcha's systems, drawn in HTML so it reflows on phones.
 * Every label comes from src/data (experience.ts and projects.ts); nothing here is new fact.
 * On laptops it holds the screen and builds up with the scroll: the sheets straighten, the database lands, then the
 * app fills in. `--p` carries the progress to the styles (.rmc in globals.css); without it the drawing is finished.
 */
const sheets = ["Orders", "Stock counts", "Purchase orders", "Receiving", "Dispensing", "Sales", "Dashboards"];
const apps = ["Orders and sales", "Inventory", "Purchasing and receiving", "Dashboards for the founders"];

export default function RmcDiagram() {
  const track = useRef<HTMLDivElement>(null);
  usePinProgress(() => track.current, useMotionOk(), (p) => track.current?.style.setProperty("--p", p.toFixed(3)));
  return (
    <div ref={track} className="rmc-track">
      <div className="rmc-pin">
        <figure className="rmc">
          <div className="rmc-grid">
            <div className="rmc-col">
              <p className="status-line">Before</p>
              <p className="rmc-head">10+ Google Sheets</p>
              <ul className="rmc-sheets" aria-label="Separate sheets">
                {sheets.map((s, i) => (
                  <li key={s} className="rmc-sheet" style={{ "--i": i } as React.CSSProperties}>
                    {s}
                    {i === 1 || i === 5 ? <span className="rmc-err">#REF!</span> : null}
                  </li>
                ))}
              </ul>
              <p className="rmc-note">Numbers disagreed from sheet to sheet, and dashboards took 2 minutes to load.</p>
            </div>

            <ArrowRight aria-hidden className="rmc-arrow" />

            <div className="rmc-col rmc-core">
              <p className="status-line">Since September 2026</p>
              <p className="rmc-head">One database</p>
              <div className="rmc-db">
                <span className="rmc-db-top" />
                <span className="font-mono text-sm">Supabase Postgres</span>
                <span className="text-xs text-muted">Each record entered once</span>
              </div>
              <ul className="rmc-chips">
                <li>Shopify sales in</li>
                <li>Google sign-in</li>
                <li>Role-based access</li>
              </ul>
            </div>

            <ArrowRight aria-hidden className="rmc-arrow" />

            <div className="rmc-col rmc-app">
              <p className="status-line">What staff use</p>
              <p className="rmc-head">One web app</p>
              <ul className="rmc-apps">
                {apps.map((a, i) => (
                  <li key={a} style={{ "--i": i } as React.CSSProperties}>{a}</li>
                ))}
              </ul>
              <p className="rmc-note">Runs on Cloudflare. Every record was checked against the old sheets, and none were lost.</p>
            </div>
          </div>
          <figcaption className="mt-6 text-sm text-muted">
            How Ritual Matcha&apos;s operations moved from separate spreadsheets to one system. The code is private, so this
            sketch is the public version.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
