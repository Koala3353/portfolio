import type { Metadata } from "next";
import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Résumé",
  "View or download the one-page résumé of Keene Xander Brigado, covering business systems, operations, automation and web development work.",
  "/cv",
);

export default function CVPage() {
  return (
    <>
      <PageHeader status="One page, PDF" title="Résumé" intro="Everything fits on one page. You can read it here, download it, or open it in a new tab.">
        <div className="flex flex-wrap gap-3">
          <a href={site.resume} download className="btn btn-primary">
            <DownloadSimple size={18} aria-hidden />
            Download résumé
          </a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Open in new tab
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </PageHeader>
      <section aria-label="Résumé preview" className="container-page pb-24">
        <div className="surface overflow-hidden p-1.5">
          <object
            data={site.resume}
            type="application/pdf"
            aria-label={`${site.name} résumé (PDF)`}
            className="block aspect-[17/23] w-full rounded-xl bg-surface-2 sm:aspect-auto sm:h-[80dvh] sm:min-h-[480px]"
          >
            <div className="flex h-full flex-col items-start justify-center gap-4 p-8">
              <p className="max-w-[50ch] leading-relaxed text-muted">
                Your browser can&apos;t display the PDF here.
              </p>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="link-underline text-accent">
                Open the résumé PDF
              </a>
            </div>
          </object>
        </div>
      </section>
    </>
  );
}
