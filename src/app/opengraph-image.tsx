import { ImageResponse } from "next/og";
import { MARK_SVG } from "@/components/brand/markSvg";

export const dynamic = "force-static";
export const alt = "Keene Brigado: diagnoses how a business runs, then builds the fix. Open to remote roles in business systems, operations and automation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString("base64")}`;

export default function OpengraphImage() {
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
