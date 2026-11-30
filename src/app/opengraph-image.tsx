import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";

// Rendered once at build time into a static PNG and linked automatically as og:image.
export const dynamic = "force-static";
export const alt = wedding.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const W = 1200;
const H = 630;

// Same arch motif as the site, drawn for the share card.
const arch = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="520" viewBox="0 0 300 420" fill="none">
<g stroke="#B8955A" stroke-linecap="round">
<path d="M10 418 V160 C10 78 72 22 150 14 C228 22 290 78 290 160 V418" stroke-width="2"/>
<path d="M24 418 V164 C24 92 80 42 150 34 C220 42 276 92 276 164 V418" stroke-width="1.1" opacity="0.7"/>
</g>
<path transform="translate(150 14)" fill="#B8955A" d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z"/>
</svg>`;

export default function OpengraphImage() {
  const date = new Date(wedding.dateISO);
  const dateLatin = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Africa/Cairo",
  })
    .format(date)
    .replace(/\//g, " · ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FBF7F0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 24,
            border: "1px solid rgba(184,149,90,0.45)",
            borderRadius: 28,
            display: "flex",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          width={360}
          height={520}
          src={`data:image/svg+xml;utf8,${encodeURIComponent(arch)}`}
          style={{ position: "absolute", top: 70, left: (W - 360) / 2 }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 60 }}>
          <div style={{ fontSize: 20, letterSpacing: 8, color: "#866434" }}>SAVE THE DATE</div>
          <div style={{ fontSize: 64, color: "#3A3128", marginTop: 26 }}>{wedding.groom.en}</div>
          <div style={{ fontSize: 48, color: "#B8955A", fontStyle: "italic" }}>&amp;</div>
          <div style={{ fontSize: 64, color: "#3A3128" }}>{wedding.bride.en}</div>
          <div style={{ width: 70, height: 1, background: "#B8955A", marginTop: 28 }} />
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#6E6257", marginTop: 20 }}>{dateLatin}</div>
        </div>
      </div>
    ),
    { width: W, height: H },
  );
}
