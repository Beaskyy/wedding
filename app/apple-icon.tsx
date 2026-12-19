import { ImageResponse } from "next/og";
import { wedding } from "@/lib/wedding";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: "#064E3B",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            bottom: 14,
            left: 14,
            border: "3px solid #C5A46D",
            borderRadius: 9999,
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            background: "#C5A46D",
            transform: "rotate(45deg)",
            marginBottom: 14,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#F9F6EF",
            fontSize: 58,
            fontFamily: "Georgia, serif",
            lineHeight: 1,
            letterSpacing: "0.04em",
          }}
        >
          <span>{wedding.monogram.left}</span>
          <span style={{ color: "#C5A46D", fontSize: 38 }}>·</span>
          <span>{wedding.monogram.right}</span>
        </div>
      </div>
    ),
    size,
  );
}
