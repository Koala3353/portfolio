import Image from "next/image";
import { Trophy } from "@phosphor-icons/react";
import { basePath } from "@/lib/site";
import type { Achievement } from "@/data/achievements";

/** Photos from the competitions, keyed by achievement title. */
const PHOTOS: Record<string, { src: string; alt: string; w: number; h: number }> = {
  "Finalist, BPI DataWave 2026": {
    src: "/competitions/bpi-datawave-team.webp",
    alt: "Keene and five teammates standing in front of the BPI DataWave backdrop",
    w: 900,
    h: 1200,
  },
  "FUSION 2026": { src: "/competitions/fusion-team.webp", alt: "Keene's team on stage at FUSION 2026 holding their award", w: 1200, h: 900 },
  "ACTS '25 Semifinalist": { src: "/competitions/nestle-acts-team.webp", alt: "Keene's team at the Nestlé ACTS '25 case competition", w: 1200, h: 900 },
};

/** A competition result on the experience timeline: lighter than a role, with a trophy dot and a photo when there is one. */
export default function WinEntry({ a }: { a: Achievement }) {
  const photo = PHOTOS[a.title];
  return (
    <article className="tl-entry" data-kind="win">
      <span className="tl-dot tl-dot-win" aria-hidden="true">
        <Trophy size={11} weight="fill" />
      </span>
      <div>
        <p className="font-mono text-sm text-subtle tabular">
          <time dateTime={a.dateTime}>{a.date}</time>
          {a.location && <> · {a.location}</>}
          {a.role && <> · {a.role}</>}
        </p>
        <p className="mt-3">
          <span className="mark text-sm">{a.placement}</span>
        </p>
        <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.08]">{a.title}</h3>
        {a.org && <p className="mt-1 text-sm text-fg">{a.org}</p>}
        <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{a.description}</p>
      </div>
      {photo && (
        <aside className="tl-aside">
          <figure className="max-w-sm overflow-hidden rounded-xl border border-line">
            <Image
              src={`${basePath}${photo.src}`}
              alt={photo.alt}
              width={photo.w}
              height={photo.h}
              sizes="(min-width: 1200px) 22rem, 90vw"
              className="aspect-[4/3] w-full object-cover object-[50%_30%]"
            />
          </figure>
        </aside>
      )}
    </article>
  );
}
