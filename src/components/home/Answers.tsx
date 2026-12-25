"use client";

import { useState } from "react";
import { ArrowRight, Plus } from "@phosphor-icons/react";
import RichText from "@/components/RichText";
import { answers } from "@/data/home";

/**
 * The questions a visitor arrives with, each with its short answer in plain view, so a skim down the rows is
 * enough. Opening a row shows the proof and a link to the section that backs it up. One row is open at a time.
 */
export default function Answers() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="answers">
      {answers.map((a, i) => {
        const on = i === open;
        return (
          <li key={a.ask} className="answer" data-open={on ? "" : undefined}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`answer-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                <span className="answer-ask">{a.ask}</span>
                <span className="answer-short"><span>{a.answer}</span></span>
                <Plus aria-hidden className="answer-icon" />
              </button>
            </h3>
            <div id={`answer-${i}`} className="answer-more" inert={!on}>
              <div>
                <p><RichText text={a.more} /></p>
                <a href={a.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline">
                  {a.see} <ArrowRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
