import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dhiren Gilson, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EDGE = 666; // 55.5% of the width, the same resting position as the home page

/** One half of the card. The name is drawn in both halves and clipped at the edge. */
function Half({ dark }: { dark?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: dark ? EDGE : 0,
        width: dark ? 1200 - EDGE : EDGE,
        height: 630,
        display: "flex",
        overflow: "hidden",
        background: dark ? "#000" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <div style={{ position: "absolute", top: 200, left: dark ? 56 - EDGE : 56, width: 1200, fontSize: 176, letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap" }}>
        Dhiren Gilson
      </div>
      <div style={{ position: "absolute", bottom: 56, left: dark ? 40 : 62, display: "flex", fontSize: 30 }}>
        {dark ? "dhiren.my.id" : "Kernels, models, and web apps"}
      </div>
    </div>
  );
}

export default async function OGImage() {
  const jost = await readFile(join(process.cwd(), "assets/Jost-Light.ttf"));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Jost", fontWeight: 300 }}>
        <Half />
        <Half dark />
      </div>
    ),
    { ...size, fonts: [{ name: "Jost", data: jost, weight: 300 }] },
  );
}
