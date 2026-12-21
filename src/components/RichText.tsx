import { Fragment } from "react";

/**
 * Tiny inline markup for scannable copy in data files:
 * **bold** for the key figure, *italic* for emphasis, __underline__ for the thing that was built.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-semibold text-fg">{p.slice(2, -2)}</strong>;
        if (p.startsWith("__")) return <span key={i} className="rich-u">{p.slice(2, -2)}</span>;
        if (p.startsWith("*") && p.length > 2) return <em key={i} className="text-fg">{p.slice(1, -1)}</em>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
