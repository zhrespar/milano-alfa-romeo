import { ImageResponse } from "next/og";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "@/components/ui/wordmark-path";

export const alt = "Milano Alfa — Maslak'ta 1998'den beri özel oto servis";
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
          padding: 80,
          background: "radial-gradient(circle at 75% 35%, #5e0f1c 0%, #0e0e0f 60%)",
          color: "#f3eee6",
        }}
      >
        <svg viewBox={WORDMARK_VIEWBOX} width={520} height={78} fill="#f3eee6">
          <path d={WORDMARK_PATH} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 80, height: 3, background: "#b3122e", marginBottom: 28 }} />
          <div style={{ fontSize: 56, lineHeight: 1.1 }}>Maslak&apos;ta 1998&apos;den beri özel oto servis</div>
          <div style={{ fontSize: 28, marginTop: 20, color: "#a8a39b" }}>
            Mekanik · Kaporta-boya · Ekspertiz · Yedek parça · 7/24 yol yardım
          </div>
        </div>
      </div>
    ),
    size,
  );
}
