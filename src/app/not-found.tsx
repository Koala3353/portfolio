import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import BrokenSheet from "@/components/BrokenSheet";
import SnakeGame from "@/components/SnakeGame";
import BtnArrow from "@/components/ui/BtnArrow";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist.",
};

const routes = [
  { href: "/projects", label: "Projects", note: `${projects.length} things I've built since 2021` },
  { href: "/experience", label: "Experience", note: "Roles and competition results on one timeline" },
  { href: "/about", label: "About", note: "How I got here and how I work" },
  { href: "/contact", label: "Contact", note: "Email is the fastest way to reach me" },
];

export default function NotFound() {
  return (
    <>
      <section className="container-page grid min-h-[calc(100dvh-4rem)] grid-cols-1 items-center gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:py-20">
        <div>
          <p className="status-line rise" style={{ "--i": 0 } as React.CSSProperties}>
            Error 404
          </p>
          <h1 className="rise mt-4 text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.92]" style={{ "--i": 1 } as React.CSSProperties}>
            This page doesn&apos;t <span className="em-serif">exist.</span>
          </h1>
          <p className="rise mt-6 max-w-[46ch] text-lg leading-relaxed text-muted" style={{ "--i": 2 } as React.CSSProperties}>
            Fixing broken references is most of my job, so here&apos;s the repair. The link was probably old or
            mistyped, and one of these is likely where you meant to go.
          </p>
          <ol className="rise ruled mt-8" style={{ "--i": 3 } as React.CSSProperties}>
            {routes.map((r, i) => (
              <li key={r.href} className="border-b border-line">
                <Link href={r.href} className="nf-link group">
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-display text-[1.75rem] leading-none">{r.label}</span>
                    <span className="mt-1 block text-sm text-muted">{r.note}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/" className="btn btn-primary rise mt-8" style={{ "--i": 4 } as React.CSSProperties}>
            Back to home
            <BtnArrow />
          </Link>
        </div>
        <div className="rise" style={{ "--i": 3 } as React.CSSProperties}>
          <BrokenSheet />
        </div>
      </section>

      <section aria-labelledby="snake-title" className="container-page border-t border-line py-20">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,1fr)_440px] md:gap-16">
          <div>
            <p className="status-line">While you&apos;re here</p>
            <h2 id="snake-title" className="mt-3 text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.02]">
              Or play a round of <span className="em-serif">snake.</span>
            </h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-muted">
              Use the arrow keys or WASD, or the on-screen buttons on a phone. Your best score is saved on this device.
            </p>
          </div>
          <SnakeGame />
        </div>
      </section>
    </>
  );
}
