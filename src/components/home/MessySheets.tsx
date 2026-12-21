/** A small drawing of three overlapping spreadsheets that disagree, with red error cells. Decorative. */
export default function MessySheets({ className }: { className?: string }) {
  const sheet = (rot: number, dx: number, dy: number, errs: [number, number][], key: string) => (
    <g key={key} transform={`translate(${dx} ${dy}) rotate(${rot} 110 70)`}>
      <rect x="0" y="0" width="220" height="140" rx="8" fill="var(--surface)" stroke="var(--line)" />
      <rect x="0" y="0" width="220" height="20" rx="8" fill="var(--surface-2)" />
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const err = errs.some(([er, ec]) => er === r && ec === c);
          return (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 52}
              y={28 + r * 18}
              width={err ? 46 : 18 + ((r * 7 + c * 13) % 26)}
              height="8"
              rx="2"
              fill={err ? "var(--bad)" : "var(--fg)"}
              opacity={err ? 0.85 : 0.18}
            />
          );
        }),
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 300 200" className={className} aria-hidden="true">
      {sheet(-9, 18, 34, [[1, 2]], "a")}
      {sheet(6, 62, 18, [[3, 1], [0, 3]], "b")}
      {sheet(-2, 38, 50, [[2, 0], [4, 2]], "c")}
    </svg>
  );
}
