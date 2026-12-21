"use client";

import { useId, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { useRich3D } from "@/lib/useRich3D";

export type Lane = {
  id: string;
  title: string;
  kicker: string;
  body: string;
  proof: string[];
  work: { slug: string; title: string; year: string; href: string; external: boolean }[];
};

const tone = ["sage", "slate", "clay"] as const;

/**
 * Three doors, one per lane. The name plate is a plain button that expands its panel
 * (aria-expanded / aria-controls), so keyboards and screen readers get an ordinary disclosure.
 * With rich 3D allowed the leaf swings open on a hinge; otherwise each lane is a flat panel.
 */
export default function LaneDoors({ lanes }: { lanes: Lane[] }) {
  const rich = useRich3D();
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setOpen((o) => (o === id ? null : id));

  return (
    <ul className={`doors mt-10 ${rich ? "doors-3d" : "doors-flat"}`}>
      {lanes.map((lane, i) => (
        <Door
          key={lane.id}
          lane={lane}
          tone={tone[i % tone.length]}
          index={i}
          open={open === lane.id}
          onToggle={() => toggle(lane.id)}
          rich={rich}
        />
      ))}
    </ul>
  );
}

function Door({
  lane,
  tone,
  index,
  open,
  onToggle,
  rich,
}: {
  lane: Lane;
  tone: string;
  index: number;
  open: boolean;
  onToggle: () => void;
  rich: boolean;
}) {
  const id = useId();
  const panelId = `${id}-room`;

  return (
    <li className="door" data-tone={tone} data-open={open ? "" : undefined}>
      <h3 className="door-head">
        <button type="button" className="door-plate" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="door-num">0{index + 1}</span>
          <span className="min-w-0 flex-1">
            <span className="door-title">{lane.title}</span>
            <span className="door-kicker">{lane.kicker}</span>
          </span>
          <span className="door-state" aria-hidden="true">
            <span className="door-state-label">{open ? "Close" : "Open"}</span>
            <span className="door-plus">+</span>
          </span>
        </button>
      </h3>

      <div className="door-frame">
        <div id={panelId} className="door-room" hidden={!rich && !open} inert={rich && !open ? true : undefined}>
          <p className="leading-relaxed text-muted">{lane.body}</p>
          <ul className="mt-5 grid gap-2.5">
            {lane.proof.map((line) => (
              <li key={line} className="tick">
                {line}
              </li>
            ))}
          </ul>
          <p className="status-line mt-6">Shipped</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {lane.work.map((w) => (
              <li key={w.slug}>
                <a
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-12 items-center justify-between gap-4 py-2"
                >
                  <span className="font-medium transition-colors group-hover:text-accent">{w.title}</span>
                  <span className="flex items-center gap-2 font-mono text-xs text-subtle">
                    {w.year}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {rich && (
          // Decorative leaf; a mouse can click it too, keyboards use the name plate above.
          <div className="door-leaf" aria-hidden="true" onClick={onToggle}>
            <span className="door-panel" />
            <span className="door-panel" />
            <span className="door-knob" />
            <span className="door-hint">Open the door</span>
          </div>
        )}
      </div>
    </li>
  );
}
