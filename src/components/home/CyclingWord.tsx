"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * A phrase that cycles through `words` (the first word upright, the rest in serif italic). Every word sits in the same grid cell
 * (only one visible), so the line keeps the width of the longest and nothing shifts.
 * Screen readers get the full list once; reduced motion shows all three as plain text.
 */
export default function CyclingWord({
  words,
  interval = 2400,
  index,
}: {
  words: readonly string[];
  interval?: number;
  /** Show this phrase instead of cycling, for a line that follows the scroll. */
  index?: number;
}) {
  const reduce = useReducedMotion();
  const [auto, setI] = useState(0);
  const held = index !== undefined;
  const i = index ?? auto;

  useEffect(() => {
    if (reduce || held) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, held, words.length, interval]);

  const list = `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

  if (reduce) return <span className="cycle-static">{list}</span>;

  return (
    <>
      <span className="sr-only">{list}</span>
      <span className="cycle" aria-hidden="true">
        {words.map((w, n) => (
          <span key={w} className="cycle-word" data-on={n === i ? "" : undefined}>
            <Phrase text={w} />
          </span>
        ))}
      </span>
    </>
  );
}

/** "fix business systems": the verb stays upright, the rest is set in serif italic. */
function Phrase({ text }: { text: string }) {
  const cut = text.indexOf(" ");
  if (cut < 0) return <span className="em-serif">{text}</span>;
  return (
    <>
      {text.slice(0, cut + 1)}
      <span className="em-serif">{text.slice(cut + 1)}</span>
    </>
  );
}
