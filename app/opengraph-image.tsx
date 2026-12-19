import { ImageResponse } from "next/og";
import { wedding } from "@/lib/wedding";

export const alt = `${wedding.bride.first} and ${wedding.groom.first}, ${wedding.date.day} ${wedding.date.month} ${wedding.date.year}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F9F6EF",
          color: "#064E3B",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", letterSpacing: "0.28em", fontSize: 18, color: "#6F552C" }}>
          <span>NIKAH</span>
          <span>LAGOS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 0.9, letterSpacing: "-0.04em" }}>
          <span>{wedding.bride.first}</span>
          <span style={{ color: "#6F552C" }}>& {wedding.groom.first}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span>{wedding.date.day} {wedding.date.month} {wedding.date.year}</span>
          <span>10:00 AM</span>
        </div>
      </div>
    ),
    size,
  );
}
