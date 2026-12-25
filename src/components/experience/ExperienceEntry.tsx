import { formatRange, type ExperienceEntry as Entry } from "@/data/experience";

const VISIBLE = 3;

export default function ExperienceEntry({ entry }: { entry: Entry }) {
  const head = entry.bullets.slice(0, VISIBLE);
  const rest = entry.bullets.slice(VISIBLE);
  return (
    <article className="tl-entry" data-current={entry.end === null ? "" : undefined}>
      <span className="tl-dot" aria-hidden="true" />
      <div>
        <p className="font-mono text-sm text-subtle tabular">
          <time dateTime={entry.start}>{formatRange(entry)}</time>
          {entry.end === null && <span className="tl-now">Now</span>}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05]">{entry.role}</h3>
        <p className="mt-2 text-sm text-muted">
          <span className="text-fg">{entry.org}</span>
          {entry.type && <span> · {entry.type}</span>}
          {entry.location && <span> · {entry.location}</span>}
        </p>
        {head.length > 0 && (
          <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-subtle">
            {head.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {rest.length > 0 && (
          <details className="group mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm text-accent hover:text-accent-hover">
              <span className="group-open:hidden">Show {rest.length} more</span>
              <span className="hidden group-open:inline">Show less</span>
            </summary>
            <ul className="mt-2 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-subtle">
              {rest.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
      {(entry.about || (entry.tags && entry.tags.length > 0)) && (
        <aside className="tl-aside">
          {entry.about && <p className="tl-about">{entry.about}</p>}
        {entry.tags && entry.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Skills">
            {entry.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>
        )}
        </aside>
      )}
    </article>
  );
}
