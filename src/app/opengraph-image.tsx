import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.personal.name}, ${portfolio.personal.titles[0]}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bars = [90, 130, 180, 150, 210, 260, 220, 170, 240, 300, 250, 190, 150, 200, 160, 110];

// The picture shown when the site is shared on LinkedIn or WhatsApp.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1f3ae0",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <div style={{ fontSize: 116, letterSpacing: -4, lineHeight: 1 }}>{portfolio.personal.name}</div>
          <div style={{ fontSize: 40, marginTop: 24 }}>{portfolio.personal.titles[0]}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", width: "100%" }}>
          {bars.map((height, i) => (
            <div key={i} style={{ width: 65, height, marginRight: 10, background: i === 9 ? "#ff5a36" : "#8fa6ff" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
