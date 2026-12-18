import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "8px",
          border: "1px solid rgba(242, 237, 228, 0.16)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "5px",
            right: "5px",
            width: "5px",
            height: "5px",
            borderRadius: "9999px",
            backgroundColor: "#E8451E",
          }}
        />
        <span
          style={{
            color: "#F2EDE4",
            fontSize: "16px",
            fontWeight: 800,
            letterSpacing: "-0.06em",
            lineHeight: 1,
            fontFamily: "sans-serif",
            marginTop: "-1px",
          }}
        >
          tp
        </span>
      </div>
    ),
    { ...size }
  );
}
