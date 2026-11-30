import { ImageResponse } from "next/og";

export const alt = "Waniya Mustafa – Data Analyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fbf8f3",
          backgroundImage:
            "linear-gradient(to right, rgba(25, 21, 16, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(25, 21, 16, 0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#191510",
          padding: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "24px",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: "#2e6bff",
            }}
          />
          Data Analyst · Portfolio
        </div>

        <div
          style={{
            display: "flex",
            border: "4px solid #ff6b2b",
            padding: "16px 40px",
            backgroundColor: "#fbf8f3",
            fontSize: "82px",
            fontWeight: "bold",
            letterSpacing: "-0.02em",
            marginBottom: "20px",
          }}
        >
          WANIYA MUSTAFA
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffd426",
              padding: "10px 24px",
              fontSize: "22px",
              fontWeight: "bold",
              border: "2px solid #191510",
            }}
          >
            Power BI
          </div>
          <div
            style={{
              backgroundColor: "#7be8e1",
              padding: "10px 24px",
              fontSize: "22px",
              fontWeight: "bold",
              border: "2px solid #191510",
            }}
          >
            Python &amp; ML
          </div>
          <div
            style={{
              backgroundColor: "#ff4d8d",
              padding: "10px 24px",
              fontSize: "22px",
              fontWeight: "bold",
              border: "2px solid #191510",
              color: "#ffffff",
            }}
          >
            SQL &amp; Analytics
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
