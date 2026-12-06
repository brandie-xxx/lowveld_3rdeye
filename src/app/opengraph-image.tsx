import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Lowveld Events, in partnership with Third Eye Africa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logos/lowveld-events-logo-white.svg"), "base64");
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
          background: "radial-gradient(circle at 75% 15%, #2f7a3e 0%, #134630 40%, #0b2419 100%)",
          color: "rgba(255,255,255,0.75)",
          fontSize: 26,
          letterSpacing: 6,
        }}
      >
        <img src={`data:image/svg+xml;base64,${logo}`} width={440} height={353} alt="" />
        <div style={{ marginTop: 36, textTransform: "uppercase" }}>In partnership with Third Eye Africa</div>
      </div>
    ),
    size,
  );
}
