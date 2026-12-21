import type { Metadata } from "next";
import Link from "next/link";
import { basePath } from "@/lib/site";

/**
 * Achievements now live on the experience timeline (the Competitions filter). This route stays so old links
 * still land somewhere: it sends visitors straight on, and search engines are told not to index it.
 */
export const metadata: Metadata = {
  title: "Achievements",
  robots: { index: false, follow: true },
  alternates: { canonical: "/experience" },
};

export default function AchievementsMoved() {
  return (
    <section className="container-page py-32">
      <meta httpEquiv="refresh" content={`0; url=${basePath}/experience/#competitions`} />
      <p className="status-line">This page moved</p>
      <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)] leading-[1]">
        Achievements are now on the <span className="em-serif">experience</span> timeline.
      </h1>
      <Link href="/experience#competitions" className="btn btn-primary mt-8">
        Go to competitions
      </Link>
    </section>
  );
}
