import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "DeeQuant Wealth Catalysts logo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/images/logo-full.png"));
const src = `data:image/png;base64,${logo.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderBottom: "16px solid #F5D97A",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={620} height={400} />
        <div style={{ marginTop: 28, fontSize: 36, color: "#5B5650", letterSpacing: "-0.01em" }}>
          Your wealth, thoughtfully managed.
        </div>
      </div>
    ),
    size,
  );
}
