import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageUrl, shareImages, site } from "@/lib/site";
import Boot, { BOOT_SCRIPT } from "@/components/brand/boot";
import Stats from "@/components/Stats";
import ScrollGrid from "@/components/motion/ScrollGrid";
import SmoothScroll from "@/components/motion/SmoothScroll";

const ui = Geist({ variable: "--font-ui", subsets: ["latin"] });
// Instrument Serif ships in one weight, so headings get size, not boldness.
const display = Instrument_Serif({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.shortName}` },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: shareImages,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: shareImages },
  // Google Search Console verification (backup to public/google8b74c32466b39f11.html).
  verification: { google: "79XGjPRkm9k6JhyRhmhAPpMih3fp7CMtVm5F6v1HBWA" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
  ],
};

// Resolves the saved theme before first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||((!t||t==='system')&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

// Scroll reveals start invisible and need React to show them. If React hasn't started within 6 seconds
// (blocked or broken script), html[data-static] makes everything visible; Stats.tsx clears it later.
const staticFallback = `setTimeout(function(){var r=document.documentElement;if(!r.dataset.ready)r.dataset.static='1';},6000);`;
const SHOW_ALL = `[style*="opacity:0"]{opacity:1!important;transform:none!important;clip-path:none!important}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${pageUrl("/")}#keene`,
  name: site.name,
  alternateName: site.shortName,
  url: pageUrl("/"),
  description: site.description,
  jobTitle: "Business Systems Consultant",
  worksFor: { "@type": "Organization", name: "Ritual Matcha Co.", url: "https://ritualmatcha.ph" },
  knowsAbout: ["Business systems", "Systems consulting", "Business analysis", "Operations", "Workflow automation", "Spreadsheets", "Database migration", "Web development"],
  address: { "@type": "PostalAddress", addressLocality: "Manila", addressCountry: "PH" },
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: "Ateneo de Manila University" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${ui.variable} ${display.variable} ${geistMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: staticFallback }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: SHOW_ALL }} />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        {/* First-visit loading screen; hidden unless BOOT_SCRIPT shows it. */}
        <Boot />
        <ScrollGrid />
        <SmoothScroll />
        <Stats />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn btn-primary"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
