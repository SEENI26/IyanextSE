import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Official compact lockup (no tagline), embedded so rendering never fetches over the network.
const LOGO_DATA_URI = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/iyanext-full.png"),
).toString("base64")}`;

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Branded 1200×630 social preview: dark ink background, angled brand planes,
 * the official logo, a label and a large title. Uses the default OG font so builds
 * never depend on a network font download.
 */
export function renderOg({ label, title, footer = "IYANEXT · Innovate Today. Lead Tomorrow." }: { label: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 54 : title.length > 45 ? 62 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #ffffff 55%, #def8ff 100%)",
          color: "#061e3d",
          position: "relative",
        }}
      >
        {/* angled planes */}
        <div style={{ position: "absolute", right: 120, top: -80, width: 150, height: 820, background: "linear-gradient(180deg, rgba(5, 199, 181,0.35), rgba(5, 199, 181,0))", transform: "skewX(-28deg)" }} />
        <div style={{ position: "absolute", right: 20, top: -80, width: 50, height: 820, background: "linear-gradient(180deg, rgba(114, 211, 75,0.35), rgba(114, 211, 75,0))", transform: "skewX(-28deg)" }} />

        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={LOGO_DATA_URI} width={312} height={112} alt="IYANEXT" />

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#007c88", marginBottom: 20 }}>{label}</div>
          <div style={{ display: "flex", fontSize: size, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#40546a" }}>{footer}</div>
      </div>
    ),
    OG_SIZE,
  );
}
