import type { Metadata } from "next";
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import LocalTime from "@/components/LocalTime";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import { contactChannels, contactIntro } from "@/data/contact";
import { pageMeta, site } from "@/lib/site";
import { availability } from "@/data/services";

export const metadata: Metadata = pageMeta(
  "Contact",
  "Email Keene Brigado or send a message about a remote role or a client project in tech consulting, systems operations or business analysis. Based in Manila, UTC+8.",
  "/contact",
);

const icons = { email: EnvelopeSimple, linkedin: LinkedinLogo, github: GithubLogo };

export default function ContactPage() {
  return (
    <>
      <PageHeader status="Based in Manila, UTC+8, working remotely" title="Get in touch" intro={contactIntro} />
      <section aria-labelledby="channels-heading" className="container-page pb-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal>
            <h2 id="channels-heading" className="text-[clamp(2rem,3vw,2.5rem)] leading-[1.05]">
              Direct channels
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {contactChannels.map((c) => {
                const Icon = icons[c.id];
                return (
                  <li key={c.id} className="flex items-center gap-4 py-4">
                    <Icon size={22} className="shrink-0 text-muted" aria-hidden />
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex min-w-0 flex-1 flex-col"
                    >
                      <span className="font-mono text-sm text-subtle">{c.label}</span>
                      <span className="flex items-center gap-1.5 truncate text-fg transition-colors group-hover:text-accent">
                        {c.display}
                        <ArrowUpRight
                          size={14}
                          aria-hidden
                          className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </a>
                    {c.id === "email" && <CopyEmailButton email={site.email} />}
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 grid gap-6">
              <div className="border-l-2 border-accent pl-5">
                <p className="status-line">Right now</p>
                <p className="mt-2 font-display text-3xl leading-tight">
                  <LocalTime />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {availability.rows[2].text}{" "}{availability.rows[3].text}
                </p>
              </div>
              <div className="border-l-2 border-line pl-5">
                <p className="status-line">Hiring?</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The résumé is one page, and the recruiter page has the 30-second version.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6">
                  <a href={site.resume} download className="inline-flex min-h-11 items-center text-sm font-medium link-underline">
                    Download résumé
                  </a>
                  <Link href="/services" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
                    For recruiters <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
