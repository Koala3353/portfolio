import Reveal from "./Reveal";

/** Standard top-of-page header: a one-line mono status, then the serif title. */
export default function PageHeader({
  title,
  status,
  intro,
  children,
}: {
  title: React.ReactNode;
  /** One short line above the title, set in small-caps mono. */
  status?: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  /** Kept so existing pages compile; no longer used. */
  seed?: number;
}) {
  return (
    <header className="container-page pb-10 pt-12 md:pb-14 md:pt-20">
      <Reveal>
        {status && (
          <p className="status-line flex items-center gap-2.5">
            <span className="live-dot" aria-hidden="true" />
            {status}
          </p>
        )}
        <h1 className="mt-4 max-w-4xl text-[clamp(3rem,9vw,6.5rem)] leading-[0.95]">{title}</h1>
        {intro && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Reveal>
      <div className="mt-10 h-px bg-line md:mt-14" />
    </header>
  );
}
