import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { grades, peak, tracks } from "@/data/initiative";

const FIRST = 2021;
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const TOTAL = YEARS.length * 12;
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return (y - FIRST) * 12 + m - 1;
};
const pct = (n: number) => `${((n / TOTAL) * 100).toFixed(2)}%`;

/** School, work, competitions and leadership on one time axis, then the grades that came out of it. */
export default function AtOnce() {
  return (
    <>
      <Reveal className="once">
        <div className="once-years" aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y}>
              <span className="max-sm:hidden">{y}</span>
              <span className="sm:hidden">&rsquo;{String(y).slice(2)}</span>
            </span>
          ))}
        </div>
        {tracks.map((t) => (
          <div key={t.label} className="once-track">
            <div>
              <h3 className="font-medium">{t.label}</h3>
              <p className="mt-1 text-sm leading-snug text-muted">{t.summary}</p>
            </div>
            <ul className="once-lane">
              <li aria-hidden="true" className="once-peak" style={{ left: pct(month(peak.at)), width: pct(1) }} />
              {t.bars.map((b) => {
                const from = month(b.start);
                const to = b.end ? month(b.end) + 1 : TOTAL;
                return (
                  <li key={b.name} className="once-row">
                    <span className="once-bar" data-now={b.end ? undefined : ""} title={b.name} style={{ left: pct(from), width: pct(to - from) }} />
                    <span className="sr-only">
                      {b.name}, {b.start} to {b.end ?? "now"}
                    </span>
                  </li>
                );
              })}
              {t.dots && (
                <li className="once-row once-row-dots">
                  {t.dots.map((d) => (
                    <span key={d.name} className="once-dot" title={d.name} style={{ left: pct(month(d.at) + 0.5) }}>
                      <span className="sr-only">
                        {d.name}, {d.at}.{" "}
                      </span>
                    </span>
                  ))}
                </li>
              )}
            </ul>
          </div>
        ))}
        <p className="once-note">
          <span className="once-key" aria-hidden="true" />
          <span>
            <span className="font-mono text-sm text-accent">{peak.label}.</span> <RichText text={peak.body} />
          </span>
        </p>
      </Reveal>
      <dl className="grade-strip">
        {grades.map((g) => (
          <div key={g.value}>
            <dt className="order-2 mt-3 text-sm leading-relaxed text-muted">{g.label}</dt>
            <dd className="order-1 font-display text-[clamp(2.5rem,4.6vw,4rem)] leading-none tabular">{g.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
