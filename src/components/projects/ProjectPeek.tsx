"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, GithubLogo, LockSimple, X } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";
import { basePath } from "@/lib/site";
import { track } from "@/lib/stats";
import BtnArrow from "@/components/ui/BtnArrow";
import ProblemFix from "@/components/projects/ProblemFix";

/**
 * A project name that opens a small window first, with the screenshot and description, instead of
 * leaving the site straight away. The window has the real links. Uses the native <dialog>, so focus,
 * Escape and the backdrop behave like a proper modal; it grows in from the row (instantly under reduced motion).
 */
export default function ProjectPeek({
  project: p,
  className,
  children,
}: {
  project: Project;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const primary = p.preview
    ? { href: p.preview, label: p.previewLabel ?? "Open live demo" }
    : p.github
      ? { href: p.github, label: "View the source" }
      : null;

  return (
    <>
      <button type="button" className={className} onClick={() => {
          track("project", p.title);
          setOpen(true);
        }} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={ref}
        className="peek-dialog"
        aria-labelledby={`${p.slug}-peek-title`}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        {open && (
          <div className="peek-dialog-body">
            <button type="button" className="peek-dialog-close" onClick={() => setOpen(false)} aria-label="Close">
              <X aria-hidden className="size-5" />
            </button>
            {p.image && (
              <div className="peek-dialog-shot">
                {/* eslint-disable-next-line @next/next/no-img-element -- loaded only when the window opens */}
                <img src={`${basePath}${p.image}`} alt={`Screenshot of ${p.title}`} width={1600} height={900} />
              </div>
            )}
            <div className="peek-dialog-text">
              <p className="status-line">
                {p.year} · {p.category}
              </p>
              <h2 id={`${p.slug}-peek-title`} className="mt-2 text-4xl leading-none md:text-5xl">
                {p.title}
              </h2>
              <ProblemFix project={p} size="sm" className="mt-5" />
              <p className={`${p.problem ? "mt-5 text-sm" : "mt-4"} leading-relaxed text-muted`}>{p.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {primary ? (
                  <a href={primary.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    {primary.label}
                    <BtnArrow />
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center gap-2 text-sm text-subtle">
                    <LockSimple aria-hidden className="size-4" /> Private, no public link
                  </span>
                )}
                {p.slug === "rmc-platform" && (
                  <Link href="/projects/ritual-matcha" className="btn btn-primary">
                    Read the case study
                    <BtnArrow />
                  </Link>
                )}
                {p.preview && p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <GithubLogo aria-hidden className="size-4" /> Source
                  </a>
                )}
                <Link href={`/projects#${p.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted link-underline">
                  On the projects page <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
