import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { pageMeta, site } from "@/lib/site";
import { testimonials, type Testimonial } from "@/data/testimonials";

export const metadata: Metadata = pageMeta(
  "Recommendations and testimonials",
  "What a client and a direct supervisor say about working with Keene Brigado, on a bakery website and in a facilities management internship.",
  "/testimonials",
);

function Attribution({ t }: { t: Testimonial }) {
  return (
    <footer className="text-sm">
      <p className="font-medium text-fg">{t.name}</p>
      <p className="text-muted">
        {t.title} · {t.relationship}
      </p>
      <p className="mt-1 font-mono text-subtle">
        <time dateTime={t.dateTime}>{t.date}</time>
      </p>
    </footer>
  );
}

function FullText({ t }: { t: Testimonial }) {
  return (
    <details className="group mt-6">
      <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-accent hover:text-accent-hover">
        Read full recommendation
      </summary>
      <p className="mt-4 max-w-[65ch] leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</p>
    </details>
  );
}

export default function TestimonialsPage() {
  const [first, second] = testimonials;

  return (
    <>
      <PageHeader status="In their words" title="Testimonials"
        intro="One is from a client and the other is from a supervisor who managed me directly."
      />

      {/* Treatment 1: large full-width pull-quote */}
      <section aria-label={`Recommendation from ${first.name}`} className="container-page pb-16">
        <Reveal as="article" className="border-t border-line pt-10">
          <blockquote>
            <p className="max-w-[30ch] font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.15]">
              &ldquo;{first.excerpt}&rdquo;
            </p>
          </blockquote>
          <div className="mt-8">
            <Attribution t={first} />
          </div>
          <FullText t={first} />
        </Reveal>
      </section>

      {/* Treatment 2: split, attribution left, quote in surface right */}
      <section aria-label={`Recommendation from ${second.name}`} className="container-page pb-20">
        <Reveal
          as="article"
          className="grid grid-cols-1 gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr] md:gap-12"
        >
          <div className="order-2 md:order-1">
            <Attribution t={second} />
          </div>
          <div className="surface order-1 p-8 md:order-2 md:p-10">
            <blockquote>
              <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.3]">&ldquo;{second.excerpt}&rdquo;</p>
            </blockquote>
            <FullText t={second} />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="more" className="container-page pb-20">
        <Reveal className="flex flex-col gap-4 border-y border-line py-8 md:flex-row md:items-center md:justify-between">
          <p id="more" className="max-w-[50ch] leading-relaxed text-muted">
            More recommendations and endorsements are on my LinkedIn profile.
          </p>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary group self-start md:self-auto">
            Read them on LinkedIn
            <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </section>

      <PageCloser
        id="testimonials-cta"
        words={[{ t: "Want" }, { t: "to" }, { t: "work" }, { t: "together?", em: true }]}
        body="Send me an email, or read the résumé first. It's one page."
        links={[
          { href: "/cv", label: "Read the résumé" },
          { href: "/projects", label: "See the projects" },
        ]}
      />
    </>
  );
}
