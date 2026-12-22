import { site } from "@/lib/site";

/**
 * Visitor stats without cookies. Nothing is stored on the visitor's device: the visit id lives in memory
 * and is gone when the tab closes or reloads. No IP address, name or fingerprint is collected.
 * Events are queued and sent in small batches to the collector in dashboard/Code.gs.
 */
export type EventType = "view" | "leave" | "resume" | "project" | "link" | "contact" | "copy" | "form";
type Event = { t: EventType; p: string; v: string; n?: number; s?: number; at: number };

const visit = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().slice(0, 13) : Math.random().toString(36).slice(2, 15);
const queue: Event[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let first = true;

/** Search engines, link previews and testing tools run the page too, and would count as visitors. */
const BOT = /bot\b|crawl|spider|slurp|Google-InspectionTool|GoogleOther|Google-Read-Aloud|facebookexternalhit|HeadlessChrome|Lighthouse|PageSpeed/i;

/** localStorage "kb-me" is set by visiting ?me=1 once, so Keene's own visits aren't counted (?me=0 undoes it). */
function allowed(): boolean {
  if (!site.statsEndpoint || typeof window === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.webdriver || nav.globalPrivacyControl || nav.doNotTrack === "1") return false;
  if (BOT.test(nav.userAgent)) return false;
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return false;
  try {
    return !localStorage.getItem("kb-me");
  } catch {
    return true;
  }
}

/** The page without the site prefix or trailing slash: "/portfolio/projects/" becomes "/projects". */
export function pagePath(pathname: string): string {
  return pathname.replace(/^\/portfolio(?=\/|$)/, "").replace(/\/$/, "") || "/";
}

function context() {
  let ref = "";
  try {
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    if (host && host !== location.hostname) ref = host;
  } catch {}
  const q = new URLSearchParams(location.search);
  return {
    ref: q.get("utm_source") || q.get("ref") || ref,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    lang: navigator.language || "",
    w: window.innerWidth,
    device: matchMedia("(pointer: coarse)").matches ? (Math.min(screen.width, screen.height) < 600 ? "Phone" : "Tablet") : "Computer",
    ua: /Edg\//.test(navigator.userAgent) ? "Edge" : /Firefox\/|FxiOS/.test(navigator.userAgent) ? "Firefox" : /Chrome\/|CriOS/.test(navigator.userAgent) ? "Chrome" : /Safari\//.test(navigator.userAgent) ? "Safari" : "Other",
  };
}

// The referrer and campaign belong to the landing page, so read them once
let ctx: ReturnType<typeof context> | undefined;

/**
 * text/plain keeps this a "simple" request; the collector's reply is never read.
 * Cookies are left out on purpose: Apps Script fails for visitors signed in to several Google accounts,
 * and sendBeacon can't omit them. keepalive lets the request finish after the page closes.
 */
function post(body: unknown) {
  fetch(site.statsEndpoint, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "text/plain" },
    mode: "no-cors",
    credentials: "omit",
    keepalive: true,
  }).catch(() => {});
}

export function flush() {
  clearTimeout(timer);
  timer = undefined;
  if (!queue.length) return;
  ctx ??= context();
  post({ kind: "events", visit, ...ctx, events: queue.splice(0, 40).map(({ at, ...e }) => ({ ...e, ago: Date.now() - at })) });
}

export function track(t: EventType, v = "", extra: { p?: string; n?: number; s?: number } = {}) {
  if (!allowed()) return;
  ctx ??= context();
  queue.push({ t, p: extra.p ?? pagePath(location.pathname), v: v.slice(0, 120), n: extra.n, s: extra.s, at: Date.now() });
  // The first page view goes out quickly, so very short visits still count
  const wait = first ? 800 : 8000;
  first = false;
  timer ??= setTimeout(flush, wait);
}

/**
 * Sends a contact form message to the dashboard inbox, which also emails it to Keene.
 * True only when both worked. The visitor chose to send this, so it skips allowed().
 */
export async function saveMessage(m: { name: string; email: string; message: string }): Promise<boolean> {
  if (!site.statsEndpoint) return false;
  ctx ??= context();
  track("form");
  try {
    const res = await fetch(site.statsEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      credentials: "omit",
      body: JSON.stringify({ kind: "message", ...m, tz: ctx.tz, ref: ctx.ref }),
    });
    return (await res.json()).ok === true;
  } catch {
    return false;
  }
}
