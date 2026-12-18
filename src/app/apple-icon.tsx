import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#121211",
          borderRadius: "40px",
          border: "3px solid rgba(242, 237, 228, 0.14)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "26px",
            right: "26px",
            width: "22px",
            height: "22px",
            borderRadius: "9999px",
            backgroundColor: "#E8451E",
          }}
        />
        <span
          style={{
            color: "#F2EDE4",
            fontSize: "92px",
            fontWeight: 800,
            letterSpacing: "-0.06em",
            lineHeight: 1,
            fontFamily: "sans-serif",
            marginTop: "-6px",
          }}
        >
          tp
        </span>
      </div>
    ),
    { ...size }
  );
}
