import { ImageResponse } from "next/og";
import { siteUrl } from "@/data/portfolio";

export const runtime = "edge";
export const alt = "Akash Prabhu P — Freelance Web Developer serving Tiruvallur and Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#09090b", color: "#fafafa", padding: "58px 64px", fontFamily: "Arial" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "68%", zIndex: 2 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#22d3ee", fontSize: 19, letterSpacing: 5, fontWeight: 700, marginBottom: 28 }}>INDEPENDENT FREELANCE DEVELOPER</div>
            <div style={{ fontSize: 66, fontWeight: 900, letterSpacing: -3, whiteSpace: "nowrap" }}>AKASH PRABHU P</div>
            <div style={{ marginTop: 24, color: "#a1a1aa", fontSize: 25, lineHeight: 1.35 }}>Building useful websites and web applications that turn client requirements into working digital products.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#22d3ee", fontSize: 23, fontWeight: 700 }}>Freelance Web Developer</div>
            <div style={{ color: "#d4d4d8", fontSize: 20, marginTop: 12 }}>Tiruvallur & Chennai · React · Next.js · TypeScript</div>
            <div style={{ color: "#71717a", fontSize: 17, marginTop: 20 }}>akashprabhu-portfolio.vercel.app</div>
          </div>
        </div>
        <div style={{ position: "absolute", right: 0, bottom: -20, width: 420, height: 610, display: "flex", alignItems: "flex-end" }}>
          <img src={siteUrl + "/images/akash-prabhu.png"} width="420" height="610" style={{ objectFit: "contain", objectPosition: "bottom" }} />
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 42, width: 5, height: 72, background: "#22d3ee" }} />
      </div>
    ),
    { ...size }
  );
}
