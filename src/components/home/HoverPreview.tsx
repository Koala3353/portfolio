"use client";

import { useEffect, useState } from "react";
import { basePath } from "@/lib/site";

const finePointer = "(hover: hover) and (pointer: fine)";

/**
 * A word that shows a small screenshot beside it on hover, for mouse users only.
 * The image is not in the HTML: it is created on the first hover, so touch devices never load it.
 */
export default function HoverPreview({
  children,
  src,
  caption,
}: {
  children: React.ReactNode;
  src: string;
  caption: string;
}) {
  const [fine, setFine] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const mq = matchMedia(finePointer);
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!fine) return <>{children}</>;

  return (
    <span className="peek" onMouseEnter={() => setArmed(true)}>
      {children}
      {armed && (
        <span className="peek-card" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative preview, loaded on hover only */}
          <img src={`${basePath}${src}`} alt="" width={240} height={135} decoding="async" />
          <span className="peek-caption">{caption}</span>
        </span>
      )}
    </span>
  );
}
