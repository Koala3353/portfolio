/**
 * The "after" state of the hero piece as a still drawing: one clean, ordered table.
 * Shown before the 3D loads, and instead of it without WebGL, on small phones and with reduced motion.
 * Colours come from the theme tokens, so it matches light and dark mode.
 */
export const stillRows = [
  ["PO-1042", "Ceremonial", "120", "Received"],
  ["PO-1043", "Culinary", "80", "Received"],
  ["PO-1044", "Premium", "64", "Received"],
  ["PO-1045", "Ceremonial", "150", "Received"],
  ["PO-1046", "Culinary", "96", "Received"],
  ["PO-1047", "Premium", "40", "Received"],
];

export default function SheetsStill({ className }: { className?: string }) {
  const x = [28, 128, 258, 318];
  return (
    <svg
      viewBox="0 0 440 330"
      className={className}
      role="img"
      aria-label="Illustration: many messy spreadsheets merged into one clean, ordered table"
    >
      <rect x="10" y="22" width="420" height="296" rx="14" fill="var(--surface-2)" opacity="0.6" />
      <rect x="4" y="12" width="420" height="296" rx="14" fill="var(--surface)" stroke="var(--line)" />
      <rect x="4" y="12" width="420" height="44" rx="14" fill="var(--mark)" />
      <rect x="4" y="40" width="420" height="16" fill="var(--mark)" />
      {["Order", "Grade", "Tins", "Status"].map((h, i) => (
        <text key={h} x={x[i]} y="39" fontFamily="var(--font-mono)" fontSize="12" fill="var(--mark-fg)" letterSpacing="1">
          {h.toUpperCase()}
        </text>
      ))}
      {stillRows.map((r, ri) => {
        const y = 56 + ri * 42;
        return (
          <g key={r[0]}>
            {ri > 0 && <line x1="4" x2="424" y1={y} y2={y} stroke="var(--line)" />}
            {r.map((c, ci) => (
              <text
                key={ci}
                x={x[ci] + (ci === 3 ? 16 : 0)}
                y={y + 26}
                fontFamily="var(--font-mono)"
                fontSize="13"
                fill={ci === 0 ? "var(--fg)" : "var(--muted)"}
              >
                {c}
              </text>
            ))}
            <circle cx={x[3] + 5} cy={y + 22} r="4" fill="var(--good)" />
          </g>
        );
      })}
    </svg>
  );
}
