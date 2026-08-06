import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const Icon = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: 7,
          color: "#1a1b1c",
          fontSize: 22,
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );

export default Icon;
