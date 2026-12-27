import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "Thomas Boye Asante, Product Designer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  const portrait = readFileSync(join(process.cwd(), "public", "images", "about", "og-portrait.jpg")).toString("base64")

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 50%, #EDE9FE 100%)", color: "#1F2937" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>Thomas Boye Asante</div>
          <div style={{ fontSize: 38, color: "#0F766E", marginTop: 24 }}>Product Designer</div>
          <div style={{ fontSize: 30, color: "#4B5563", marginTop: 24, lineHeight: 1.3 }}>YenDidii · Culdaet Audio · Scout Cam</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${portrait}`} width={400} height={400} style={{ borderRadius: 40, objectFit: "cover" }} />
      </div>
    ),
    size,
  )
}
