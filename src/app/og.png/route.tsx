import { ImageResponse } from "next/og";
import { MARK_SVG } from "@/components/brand/markSvg";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const mark = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString("base64")}`;

// The share preview. A route named og.png, because GitHub Pages picks the file type from the extension:
// Next's own opengraph-image file has none, so it was served as a download and previews could fail.
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 52,
          padding: "0 72px",
          color: "#EDEAE3",
          fontFamily: "sans-serif",
          background:
            "radial-gradient(60% 70% at 18% 30%, rgba(242,196,107,0.14), rgba(242,196,107,0) 70%), #111110",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into the PNG, never sent to a browser */}
        <img src={mark} width={250} height={250} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#F2C46B" }}>Manila, UTC+8</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            Keene Brigado
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 29, lineHeight: 1.35, color: "#A9A59C" }}>
            <span>Diagnoses how a business runs, then builds the fix.</span>
            <span>Open to remote roles in business systems, operations and automation.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
