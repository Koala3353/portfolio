import type { Project } from "@/data/projects";
import StrikeText from "@/components/projects/StrikeText";

/**
 * The before-and-after of a project as a two-step mini timeline: what was broken, then what I built.
 * Renders nothing for projects without a `problem`.
 */
export default function ProblemFix({
  project: p,
  size = "md",
  className = "",
  showResult = true,
  strike = false,
}: {
  project: Project;
  size?: "sm" | "md";
  className?: string;
  showResult?: boolean;
  /** Crosses the problem out as it scrolls up the screen. */
  strike?: boolean;
}) {
  if (!p.problem || !p.fix) return null;
  return (
    <div className={`pf pf-${size} ${className}`}>
      <div className="pf-step pf-before">
        <p className="pf-tag">What was broken</p>
        <p className="pf-text">{strike ? <StrikeText>{p.problem}</StrikeText> : p.problem}</p>
      </div>
      <div className="pf-step pf-after">
        <p className="pf-tag">What I built</p>
        <p className="pf-text">{p.fix}</p>
      </div>
      {showResult && p.result && (
        <p className="pf-result">
          <span className="mark tabular font-mono">{p.result}</span>
          <span className="text-muted">{p.resultLabel}</span>
        </p>
      )}
    </div>
  );
}
