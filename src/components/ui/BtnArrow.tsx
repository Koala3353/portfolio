import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/** The small arrow circle at the end of a primary pill button. */
export default function BtnArrow() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <ArrowRight weight="bold" className="size-3.5" />
    </span>
  );
}
