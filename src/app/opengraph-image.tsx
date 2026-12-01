import { ImageResponse } from "next/og";

export const alt = "SIMRS Rekam, sistem informasi manajemen rumah sakit KodeLokal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#143a59",
          padding: "72px 80px",
          color: "#eef5fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 10,
              backgroundColor: "#3592d4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            R
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>
            <span style={{ color: "#56b0ec" }}>kode</span>
            <span style={{ color: "#f5843d" }}>lokal</span>
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#a8c2d8",
              marginLeft: 8,
              paddingLeft: 22,
              borderLeft: "1px solid rgba(148,197,235,0.35)",
            }}
          >
            SIMRS Rekam
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#94c5eb",
            }}
          >
            Sistem informasi rumah sakit
          </div>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.06,
              fontWeight: 700,
              maxWidth: 900,
              letterSpacing: -2,
            }}
          >
            Pendaftaran, rekam medis, dan jadwal poli dalam satu alur.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#a8c2d8",
            borderTop: "1px solid rgba(148,197,235,0.35)",
            paddingTop: 26,
          }}
        >
          <span>rs.kodelokal.store</span>
          <span style={{ color: "#f5843d" }}>Mitra Digital Anda</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
