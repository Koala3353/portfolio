"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * One serif italic word that cycles through `words`. Every word sits in the same grid cell
 * (only one visible), so the line keeps the width of the longest and nothing shifts.
 * Screen readers get the full list once; reduced motion shows all three as plain text.
 */
export default function CyclingWord({ words, interval = 2400 }: { words: readonly string[]; interval?: number }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, words.length, interval]);

  const list = `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

  if (reduce) return <span className="em-serif">{list}</span>;

  return (
    <>
      <span className="sr-only">{list}</span>
      <span className="cycle" aria-hidden="true">
        {words.map((w, n) => (
          <span key={w} className="cycle-word em-serif" data-on={n === i ? "" : undefined}>
            {w}
          </span>
        ))}
      </span>
    </>
  );
}
