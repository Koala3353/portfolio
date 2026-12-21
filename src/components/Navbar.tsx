"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown, CircleHalf, List, MagnifyingGlass, Moon, Sun, X } from "@phosphor-icons/react";
import { primaryNav, secondaryNav, site } from "@/lib/site";
import BtnArrow from "./ui/BtnArrow";
import LocalTime from "./LocalTime";
import { useTheme } from "./theme";
import CommandMenu from "./CommandMenu";
import BrandMark from "./brand/BrandMark";

function ThemeButton() {
  const { pref, cycle } = useTheme();
  const Icon = pref === "light" ? Sun : pref === "dark" ? Moon : CircleHalf;
  return (
    <button
      onClick={cycle}
      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
      aria-label={`Theme: ${pref}. Click to change.`}
      title={`Theme: ${pref}`}
    >
      <Icon size={18} />
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const closeCmd = useCallback(() => setCmdOpen(false), []);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close menus on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing UI to navigation
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Lock page scroll while the phone menu covers the screen
  useEffect(() => {
    if (!mobileOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Global shortcuts: Cmd/Ctrl+K for the command menu, Escape closes menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const moreActive = secondaryNav.some((l) => l.href !== "/contact" && isActive(l.href));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
        <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Primary">
          <Link href="/" className="group flex min-h-11 items-center gap-2.5 text-fg">
            <BrandMark className="size-8 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
            <span className="whitespace-nowrap font-display text-[1.2rem] leading-none sm:text-[1.35rem]">Keene Brigado</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative flex min-h-10 items-center rounded-full px-3.5 text-sm transition-colors ${
                  isActive(link.href) ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {isActive(link.href) && (
                  <motion.span
                    layoutId={reduce ? undefined : "nav-pill"}
                    className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {link.label}
              </Link>
            ))}

            <div ref={moreRef} className="relative">
              <button
                onClick={() => setMoreOpen((o) => !o)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`flex min-h-10 items-center gap-1 rounded-full px-3.5 text-sm transition-colors hover:text-fg ${
                  moreActive ? "text-fg" : "text-muted"
                }`}
              >
                More
                <CaretDown size={12} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="surface absolute right-0 top-full mt-2 w-48 origin-top-right p-1.5"
                  >
                    {secondaryNav
                      .filter((l) => l.href !== "/contact")
                      .map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          aria-current={isActive(link.href) ? "page" : undefined}
                          className={`flex min-h-11 items-center rounded-xl px-3 text-sm transition-colors ${
                            isActive(link.href) ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg"
                          }`}
                        >
                          {link.label}
                        </Link>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-subtle transition-colors hover:text-fg lg:flex"
              aria-label="Open command menu"
            >
              <MagnifyingGlass size={15} />
              <kbd className="font-mono text-xs">⌘K</kbd>
            </button>
            <button
              onClick={() => setCmdOpen(true)}
              className="grid size-11 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg lg:hidden"
              aria-label="Open command menu"
            >
              <MagnifyingGlass size={18} />
            </button>
            <ThemeButton />
            <Link href="/contact" className="btn btn-primary ml-2 hidden min-h-10 px-4 text-sm md:inline-flex">
              Get in touch
            </Link>
            <button
              className="grid size-11 place-items-center rounded-full text-fg lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <List size={20} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.08 } }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="mnav lg:hidden"
          >
            <div className="container-page flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-2.5" aria-label="Keene Brigado, home">
                <BrandMark className="size-8" />
                <span className="font-display text-xl">Keene Brigado</span>
              </Link>
              <button
                autoFocus
                onClick={() => setMobileOpen(false)}
                className="mnav-close"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto py-6">
              <ol className="mnav-list">
                {[{ href: "/", label: "Home" }, ...primaryNav, ...secondaryNav.filter((l) => l.href !== "/contact")].map(
                  (link, i) => {
                    const active = isActive(link.href);
                    return (
                      <li key={link.href} className="overflow-hidden">
                        <motion.div
                          initial={reduce ? false : { y: "105%" }}
                          animate={{ y: 0 }}
                          exit={reduce ? undefined : { y: "105%", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 + i * 0.045 }}
                        >
                          <Link href={link.href} aria-current={active ? "page" : undefined} className="mnav-link" data-active={active || undefined}>
                            <span className="mnav-num">{String(i + 1).padStart(2, "0")}</span>
                            <span className="mnav-label">{link.label}</span>
                            {active && <span className="mnav-dot" aria-hidden />}
                          </Link>
                        </motion.div>
                      </li>
                    );
                  }
                )}
              </ol>
            </nav>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="mnav-foot container-page"
            >
              <Link href="/contact" className="btn btn-primary">
                Get in touch
                <BtnArrow />
              </Link>
              <div className="mt-6 grid gap-1 font-mono text-xs text-subtle">
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-sm text-fg">{site.email}</a>
                <div className="flex flex-wrap items-center gap-x-5">
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-fg">LinkedIn</a>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-fg">GitHub</a>
                  <LocalTime />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandMenu open={cmdOpen} onClose={closeCmd} />
    </>
  );
}
