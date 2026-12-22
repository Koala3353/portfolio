import type { Metadata } from "next";

export const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

export const site = {
  name: "Keene Xander Brigado",
  shortName: "Keene Brigado",
  url: "https://koala3353.github.io/portfolio",
  title: "Keene Xander Brigado | Business systems, operations and automation",
  description:
    "I fix the systems businesses run on, usually the ones held together by spreadsheets. Open to remote roles in business systems, operations and automation.",
  email: "brigadokeene@gmail.com",
  github: "https://github.com/Koala3353",
  linkedin: "https://linkedin.com/in/keene-brigado",
  resume: `${basePath}/resume.pdf`,
  formEndpoint:
    "https://script.google.com/macros/s/AKfycbySc20ht17M5_nN1J_4khKAyDJewNazERoj2cZBrfu64L1DLm5v_uB4M3hfZbDVeLAx/exec",
  /**
   * Web app URL of the private dashboard's "collector" (see dashboard/README.md).
   * While this is empty, no visitor stats are sent and messages only go to formEndpoint.
   */
  statsEndpoint:
    "https://script.google.com/macros/s/AKfycbw7YVMDS_xFCI_CRPCiyipQ-x0zSwV8b_g8cwZG23tCxGwh_8O4rlKX6eoc-NHP6cpmVg/exec",
};

export const primaryNav = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "For recruiters" },
] as const;

export const secondaryNav = [
  { href: "/testimonials", label: "Testimonials" },
  { href: "/cv", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

/** The image shown when a link to the site is shared (src/app/og.png). */
export const shareImages = [
  { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.shortName}, business systems, operations and automation` },
];

/** The one address of a page. GitHub Pages redirects the version without the last slash. */
export const pageUrl = (path: string) => `${site.url}${path === "/" ? "" : path}/`;

/** Page metadata with its own share preview, so a shared link names the page instead of the home page. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: pageUrl(path) },
    openGraph: { title: full, description, url: pageUrl(path), type: "website", locale: "en_US", siteName: site.name, images: shareImages },
    twitter: { card: "summary_large_image", title: full, description, images: shareImages },
  };
}

export const allRoutes = ["/", "/projects/ritual-matcha", ...primaryNav.map((l) => l.href), ...secondaryNav.map((l) => l.href)];
