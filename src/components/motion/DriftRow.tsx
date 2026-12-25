"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { useDriftOk, useWideDriftOk } from "@/lib/useMotionOk";

/** Pixels per second. Slow enough to read a caption as it passes. */
const SPEED = 28;
/** How long the row waits after a finger lifts or a swipe settles before it drifts again. */
const REST = 1500;

/**
 * A list of cards. On phones it is one row that drifts in an endless loop (left to right, or right to left with `toLeft`) and stops while it is
 * hovered, pressed, swiped or focused. Larger screens get `className` (a grid); with reduced motion phones
 * keep the plain swipe row. Children are the <li> items.
 *
 * It moves the real scroll position, so swiping by hand still works. The cards are drawn three times and the
 * position is kept in the middle copy, which leaves a full set to swipe through on either side.
 */
export default function DriftRow({
  children,
  className = "",
  label,
  tablets = false,
  toLeft = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** What the row holds, for the pause button: "Pause the {label}". */
  label: string;
  /** Keep drifting on tablets too, up to 1024px. */
  tablets?: boolean;
  /** Drift right to left, so the next card comes in from the right. */
  toLeft?: boolean;
}) {
  const phone = useDriftOk();
  const upToLaptop = useWideDriftOk();
  const drift = tablets ? upToLaptop : phone;
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const stoppedRef = useRef(false);

  /** Width of one set of cards, gaps included. */
  const setWidth = () => {
    const sets = track.current?.children;
    return sets && sets.length > 1 ? (sets[1] as HTMLElement).offsetLeft - (sets[0] as HTMLElement).offsetLeft : 0;
  };

  // Start on the first card of the middle copy, before the browser paints.
  useLayoutEffect(() => {
    if (!drift || !scroller.current) return;
    scroller.current.scrollLeft = setWidth();
    // The outer copies can be tapped, but the keyboard and screen readers only meet each card once.
    track.current
      ?.querySelectorAll<HTMLElement>(":scope > [aria-hidden] :is(a, button)")
      .forEach((n) => { n.tabIndex = -1; });
  }, [drift]);

  useEffect(() => {
    const el = scroller.current;
    const row = track.current;
    if (!drift || !el || !row) return;

    let frame = 0;
    let before = 0;
    let pos = el.scrollLeft;
    let seen = pos;
    let resumeAt = 0;
    let hovered = false;
    let pressed = false;
    let focused = false;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(50, now - before) / 1000;
      before = now;

      // Someone else moved the row: a swipe, its momentum, or a trackpad.
      if (Math.abs(el.scrollLeft - seen) > 1) {
        seen = pos = el.scrollLeft;
        row.style.transform = "";
        resumeAt = now + REST;
      }
      if (hovered || pressed || focused || stoppedRef.current || now < resumeAt) return;

      const width = setWidth();
      if (!width) return;
      pos += (toLeft ? SPEED : -SPEED) * dt;
      while (pos < width) pos += width;
      while (pos >= width * 2) pos -= width;
      el.scrollLeft = pos;
      seen = el.scrollLeft;
      // Safari only scrolls by whole pixels, so the leftover fraction goes on the row to keep it smooth.
      row.style.transform = `translate3d(${seen - pos}px, 0, 0)`;
    };

    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovered = true; };
    const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") hovered = false; };
    const press = () => { pressed = true; };
    const lift = (e: TouchEvent) => {
      if (e.touches.length) return;
      pressed = false;
      resumeAt = performance.now() + REST;
    };
    const focus = (e: FocusEvent) => { focused = (e.target as HTMLElement).matches(":focus-visible"); };
    const blur = () => { focused = false; };
    el.addEventListener("focusin", focus);
    el.addEventListener("focusout", blur);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("touchstart", press, { passive: true });
    el.addEventListener("touchend", lift);
    el.addEventListener("touchcancel", lift);

    // Only runs while the row is on screen.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      row.style.transform = "";
      el.removeEventListener("focusin", focus);
      el.removeEventListener("focusout", blur);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("touchstart", press);
      el.removeEventListener("touchend", lift);
      el.removeEventListener("touchcancel", lift);
    };
  }, [drift, toLeft]);

  if (!drift) return <ul className={`swipe-row ${tablets ? "swipe-row-tablets " : ""}${className}`}>{children}</ul>;

  return (
    <div>
      <div ref={scroller} className="reel">
        <div ref={track} className="reel-track">
          {[0, 1, 2].map((copy) => (
            <ul key={copy} className="reel-set" aria-hidden={copy !== 1 || undefined}>
              {children}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="reel-toggle"
        aria-label={`${stopped ? "Play" : "Pause"} the ${label}`}
        onClick={() => {
          stoppedRef.current = !stopped;
          setStopped(!stopped);
        }}
      >
        {stopped ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
