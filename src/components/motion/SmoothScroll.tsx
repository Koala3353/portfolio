"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Eased wheel and trackpad scrolling (Lenis). The page still scrolls natively underneath, so
 * scroll-linked effects, anchors and the keyboard keep working. Off for touch screens, where the
 * phone's own scrolling is already smooth, and with reduced motion. Dialogs and menus scroll on their own.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      anchors: { offset: -80 },
      prevent: (node) => !!node.closest?.("dialog, [role='dialog'], [data-lenis-prevent]"),
    });

    // Pause while something locks the page (the mobile menu sets body overflow: hidden).
    const mo = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
