import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import ScrollWords from "@/components/motion/ScrollWords";
import { site } from "@/lib/site";

type Word = { t: string; em?: boolean };

/** The end of every page: one big serif line that lights up as it scrolls in, then the email in a big pill. */
export default function PageCloser({
  id,
  words,
  body,
  links = [],
}: {
  id: string;
  words: Word[];
  body: React.ReactNode;
  links?: { href: string; label: string; download?: boolean }[];
}) {
  return (
    <section aria-labelledby={id} className="container-page pb-16 md:pb-24">
      <div className="closer">
        <ScrollWords id={id} className="closer-title" words={words} />
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{body}</p>
        <div className="closer-pill">
          <a href={`mailto:${site.email}`} className="closer-email">
            {site.email}
          </a>
          <CopyEmailButton email={site.email} />
        </div>
        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {links.map((l) =>
              l.download ? (
                <a key={l.href} href={l.href} download className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
                  {l.label}
                </a>
              ) : (
                <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
                  {l.label} <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}
