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
          background: "#F9F6EF",
          color: "#064E3B",
          padding: "36px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "2px solid #C5A46D",
            padding: "48px 56px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              letterSpacing: "0.28em",
              fontSize: 18,
              color: "#6F552C",
            }}
          >
            <span>{wedding.celebration.toUpperCase()} · {wedding.venue.city.toUpperCase()}</span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 68,
                height: 68,
                borderRadius: 9999,
                border: "1.5px solid #C5A46D",
                color: "#064E3B",
                letterSpacing: "0.1em",
                fontSize: 20,
                fontFamily: "Georgia, serif",
              }}
            >
              {wedding.monogram.left}·{wedding.monogram.right}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Georgia, serif",
              fontSize: 88,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
            }}
          >
            <span>{wedding.bride.first}</span>
            <span style={{ color: "#6F552C", fontStyle: "italic" }}>
              &amp; {wedding.groom.first}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(197, 164, 109, 0.6)",
              paddingTop: 24,
              fontSize: 24,
              fontFamily: "Georgia, serif",
            }}
          >
            <span>{wedding.date.display}</span>
            <span style={{ color: "#6F552C" }}>
              {wedding.date.time} · {wedding.hashtag}
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
