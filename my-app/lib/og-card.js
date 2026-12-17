// Kartu preview (og:image) yang tampil saat link website dibagikan di LinkedIn atau WhatsApp.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const colours = {
  bg: "#000000",
  surface: "#0a0a0a",
  ink: "#ededed",
  muted: "#a1a1a1",
  line: "#2e2e2e",
  accent: "#0057ff",
  accentText: "#62a6ff",
};

const font = () => readFileSync(join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"));

// Ambil gambar dari folder public sebagai data URL, supaya ikut tergambar di kartu.
export function publicImage(src) {
  if (!src) return null;
  const file = readFileSync(join(process.cwd(), "public", src));
  const type = src.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${file.toString("base64")}`;
}

export async function ogCard({ eyebrow, title, sub, foot, image }) {
  const wide = !image;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: colours.bg, color: colours.ink, fontFamily: "Geist", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 6, background: colours.accent }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 64px 56px", width: wide ? "100%" : 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: colours.muted }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: colours.accent }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: wide ? 112 : title.length > 16 ? 64 : 80, lineHeight: 1, letterSpacing: "-0.05em" }}>{title}</div>
            <div style={{ fontSize: wide ? 40 : 28, lineHeight: 1.35, color: wide ? colours.accentText : colours.muted, maxWidth: wide ? 900 : 520 }}>{sub}</div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: colours.muted }}>{foot}</div>
        </div>
        {image && (
          <div style={{ display: "flex", flex: 1, padding: "72px 64px 56px 0" }}>
            <div style={{ display: "flex", width: "100%", height: "100%", border: `1px solid ${colours.line}`, borderRadius: 16, overflow: "hidden", background: colours.surface }}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img src={image} width={496} height={502} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "0% 0%" }} />
            </div>
          </div>
        )}
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Geist", data: font(), style: "normal", weight: 400 }] },
  );
}
