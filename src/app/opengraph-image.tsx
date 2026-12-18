import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export const alt =
  "TurningPebble Studio — Web systems you own. Brands built to last.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#121211",
          padding: "36px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(242, 237, 228, 0.14)",
            borderRadius: "24px",
            padding: "48px 56px",
            backgroundColor: "#121211",
          }}
        >
          {/* Top Row */}
          <div
            style={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                borderRadius: "9999px",
                border: "1px solid rgba(242, 237, 228, 0.18)",
                backgroundColor: "#1C1B19",
                padding: "10px 22px",
                color: "#F2EDE4",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              turningpebble studio
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                borderRadius: "9999px",
                border: "1px solid rgba(242, 237, 228, 0.18)",
                backgroundColor: "#1C1B19",
                padding: "10px 22px",
                color: "#F2EDE4",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "9999px",
                  backgroundColor: "#E8451E",
                  marginRight: "12px",
                }}
              />
              <span>ACCEPTING PROJECTS</span>
            </div>
          </div>

          {/* Center Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: "84px",
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
                color: "#F2EDE4",
              }}
            >
              <span>Web systems you&nbsp;</span>
              <span style={{ color: "#E8451E" }}>own.</span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "84px",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                color: "#F2EDE4",
              }}
            >
              Brands built to last.
            </div>
          </div>

          {/* Bottom Strip */}
          <div
            style={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(242, 237, 228, 0.14)",
              paddingTop: "24px",
              fontSize: "18px",
              color: "#8F8A82",
            }}
          >
            <span>glennepal.com  •  goldspotnp.com  •  harshmobiles.shop</span>
            <span style={{ color: "#F2EDE4", fontWeight: 600 }}>
              turningpebble@gmail.com
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
