"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { site } from "@/lib/site";
import { flush, pagePath, track } from "@/lib/stats";

/** Counts page views, reading time, scroll depth and link clicks. Renders nothing. See src/lib/stats.ts. */
export default function Stats() {
  const pathname = usePathname();

  // React is running: cancels the "show everything" fallback in layout.tsx
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = "1";
    delete root.dataset.static;
    const me = new URLSearchParams(location.search).get("me");
    try {
      if (me === "1") localStorage.setItem("kb-me", "1");
      if (me === "0") localStorage.removeItem("kb-me");
    } catch {}
  }, []);

  // One "view" per page, then a "leave" with the seconds it was actually on screen and how far it was scrolled
  useEffect(() => {
    const p = pagePath(pathname);
    let shown = document.visibilityState === "visible" ? performance.now() : 0;
    let seconds = 0;
    let depth = 0;
    track("view", "", { p });

    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      depth = Math.max(depth, max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100);
    };
    const pause = () => {
      if (shown) seconds += (performance.now() - shown) / 1000;
      shown = 0;
    };
    const report = () => {
      pause();
      if (seconds >= 1) track("leave", "", { p, n: Math.min(1800, Math.round(seconds)), s: depth });
      seconds = 0;
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        report();
        flush();
      } else shown = performance.now();
    };

    window.addEventListener("scroll", measure, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("scroll", measure);
      document.removeEventListener("visibilitychange", onVisibility);
      report();
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      if (href.startsWith("mailto:")) track("contact", "Email link");
      else if (href === site.resume) track("resume");
      else if (/^https?:/.test(href) && a.hostname !== location.hostname) track("link", a.hostname.replace(/^www\./, "") + a.pathname.replace(/\/$/, ""));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
