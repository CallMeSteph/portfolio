import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = "CallMeSteph — Web Developer. Design with purpose. Built to make an impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#101014",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(139,92,246,0.35), transparent 45%), radial-gradient(circle at 0% 100%, rgba(59,130,246,0.12), transparent 40%)",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: -1 }}>
          <span style={{ opacity: 0.7, fontWeight: 300 }}>callme</span>
          <span style={{ fontWeight: 700 }}>Steph</span>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#8B5CF6", marginLeft: 6, marginTop: 14 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 6,
              color: "#A78BFA",
              marginBottom: 28,
            }}
          >
            WEB DEVELOPER
          </div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.02, letterSpacing: -3, fontWeight: 600, maxWidth: 980 }}>
            I build digital experiences that move businesses forward.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#A1A1AD" }}>
          <span>{siteConfig.tagline}</span>
          <span style={{ color: "#8B5CF6" }}>Crafted by CallMeSteph</span>
        </div>
      </div>
    ),
    size,
  );
}
