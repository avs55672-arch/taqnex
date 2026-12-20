import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "TAQNEX social media marketing agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const file = await readFile(join(process.cwd(), "public/brand/taqnex-mark.png"));
  const mark = `data:image/png;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#fbf8f4", color: "#121212" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, fontWeight: 700, letterSpacing: -1.5 }}>
          <img src={mark} width={44} height={48} alt="" />
          TAQNEX
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02 }}>
          <span>Social media that turns</span>
          <span style={{ color: "#f2541b" }}>followers into customers.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#55524e" }}>
          <span>Strategy · Content · Reels · Paid ads</span>
          <span>18 client case studies</span>
        </div>
      </div>
    ),
    size,
  );
}
