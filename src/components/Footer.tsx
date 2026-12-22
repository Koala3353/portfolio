import Link from "next/link";
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { primaryNav, secondaryNav, site } from "@/lib/site";
import LocalTime from "@/components/LocalTime";

const socials = [
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
  { href: site.github, label: "GitHub", Icon: GithubLogo },
  { href: `mailto:${site.email}`, label: "Email", Icon: EnvelopeSimple },
];

const groups = [
  { label: "Explore", links: primaryNav },
  { label: "More", links: secondaryNav },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-16">
        <div className="max-w-md">
          <p className="font-display text-3xl leading-none">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Management Engineering at Ateneo de Manila University, based in Manila, Philippines.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid max-w-md grid-cols-2 gap-x-10 sm:gap-x-16 md:max-w-none">
          {groups.map((g) => (
            <nav key={g.label} aria-label={`Footer: ${g.label.toLowerCase()}`}>
              <p className="status-line">{g.label}</p>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="container-page flex flex-col items-start justify-between gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:items-center">
        <p className="font-mono">
          © {new Date().getFullYear()} {site.name} · <LocalTime />
        </p>
        {site.statsEndpoint && <p>Visits are counted without cookies.</p>}
        <p className="hidden sm:block">
          Press <kbd className="rounded border border-line px-1 font-mono">⌘K</kbd> to jump anywhere.
        </p>
      </div>
    </footer>
  );
}
