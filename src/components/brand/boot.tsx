import type { CSSProperties } from "react";
import { MARK_SVG } from "./markSvg";

/**
 * The loading screen. Server-rendered and hidden by default, so no-JS visitors never see it.
 * BOOT_SCRIPT (in <head>) shows it before first paint:
 *  - html[data-boot="full"]: the first visit ever. Messy sheet cells scatter in with red errors, snap into one
 *    clean table, fold into the K mark and the name, then lift away like a curtain (~3 s, longer if the page is
 *    still loading, never more than 6 s).
 *  - html[data-boot="show"]: a later visit in a new tab. Just the K mark building itself (~650 ms).
 * A click or any key skips it. Reduced motion always gets the short, still version.
 */

const COLS = 7;
const ROWS = 6;
const ERRORS: Record<number, string> = { 9: "#REF!", 17: "#N/A", 24: "#REF!", 31: "#DIV/0!", 38: "#N/A" };

// Deterministic pseudo-random numbers, so the server and every visit draw the same mess.
function rand(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
  const r = Math.floor(i / COLS);
  const c = i % COLS;
  return {
    i,
    r,
    c,
    err: ERRORS[i],
    style: {
      "--x": `${(rand(i + 1) - 0.5) * 220}px`,
      "--y": `${(rand(i + 7) - 0.5) * 160}px`,
      "--rot": `${(rand(i + 13) - 0.5) * 34}deg`,
      "--d": `${Math.round(rand(i + 21) * 520)}ms`,
      "--c": c,
      "--r": r,
      "--w": `${38 + Math.round(rand(i + 31) * 50)}%`,
    } as CSSProperties,
  };
});

export default function Boot() {
  return (
    <div className="boot" aria-hidden="true">
      <div className="boot-sheet">
        {cells.map((cell) => (
          <span key={cell.i} className="boot-cell" data-head={cell.r === 0 || undefined} data-err={cell.err ? "" : undefined} style={cell.style}>
            <i>{cell.err ? <b>{cell.err}</b> : null}</i>
          </span>
        ))}
      </div>

      <div className="boot-stage">
        <div className="boot-mark" dangerouslySetInnerHTML={{ __html: MARK_SVG }} />
        <p className="boot-name">Keene Brigado</p>
        <p className="boot-tag">Sheets to system</p>
      </div>

      <p className="boot-status">
        <span>Opening 12 spreadsheets</span>
        <span>Fixing 5 broken formulas</span>
        <span>One system, ready</span>
      </p>
      <p className="boot-count" />
    </div>
  );
}

export const BOOT_SCRIPT = `(function(){
var root=document.documentElement;
var q=location.search;
var replay=/[?&]intro(=|&|$)/.test(q);
var seen=false,thisTab=false;
try{seen=!!localStorage.getItem('kb-intro');thisTab=!!sessionStorage.getItem('kb-boot');}catch(e){}
if(thisTab&&!replay)return;
try{sessionStorage.setItem('kb-boot','1');localStorage.setItem('kb-intro','1');}catch(e){}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var full=(replay||!seen)&&!reduce;
root.dataset.boot=full?'full':'show';
var gone=false,start=Date.now(),min=full?3000:(reduce?200:650);
function leave(){if(gone)return;gone=true;root.dataset.bootLeave='1';setTimeout(function(){root.removeAttribute('data-boot');root.removeAttribute('data-boot-leave');},900);}
function whenReady(){var wait=Math.max(0,min-(Date.now()-start));setTimeout(leave,wait);}
if(full){if(document.readyState==='complete')whenReady();else window.addEventListener('load',whenReady,{once:true});setTimeout(leave,6000);}
else setTimeout(leave,min);
document.addEventListener('click',leave,{once:true});
document.addEventListener('keydown',leave,{once:true});
})();`;
