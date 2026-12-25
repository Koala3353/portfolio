import { glosses, monthName, shortList } from "@/data/initiative";

/** The timeline on phones: the activities that say the most, as a plain list. The full chart opens from a button. */
export default function ShortTimeline() {
  return (
    <ol className="short-time">
      {glosses
        .filter((g) => shortList.includes(g.name))
        .map((g) => (
          <li key={g.name} data-type={g.type}>
            <p className="gloss-name">
              <span className="font-mono text-fg">{monthName(g.from)}</span> · {g.name}
            </p>
            <p className="gloss-head">{g.head}</p>
            <p className="gloss-text">{g.text}</p>
          </li>
        ))}
    </ol>
  );
}
