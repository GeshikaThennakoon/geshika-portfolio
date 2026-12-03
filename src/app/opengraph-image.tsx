
import { ImageResponse } from "next/og";

export const alt =
  "Geshika Thennakoon - Software Engineering Portfolio";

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
          position: "relative",
          backgroundColor: "#090b08",
          color: "#ffffff",
          padding: "48px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            width: 700,
            height: 700,
            right: -180,
            top: -100,
            background:
              "radial-gradient(circle, #263616 0%, transparent 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            border: "1px solid #39452a",
            borderRadius: 30,
            padding: 48,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Main Content */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 52,
                fontWeight: 800,
                color: "#c5fa45",
              }}
            >
              g.
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 19,
                letterSpacing: 5,
                color: "#c5fa45",
                marginTop: 25,
              }}
            >
              SOFTWARE ENGINEER
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 80,
                fontWeight: 800,
                lineHeight: 1.1,
                marginTop: 25,
              }}
            >
              <span>Geshika</span>

              <span style={{ color: "#c5fa45" }}>
                Thennakoon.
              </span>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 25,
                color: "#a1a1aa",
                marginTop: 25,
              }}
            >
              Creative by nature. Engineer by choice.
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 32,
              }}
            >
              {["Full-Stack", "AI & ML", "Cloud & APIs"].map(
                (item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      border: "1px solid #394529",
                      backgroundColor: "#181c13",
                      borderRadius: 30,
                      padding: "12px 20px",
                      fontSize: 18,
                      color: "#c5fa45",
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Branding Card */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: 35,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 220,
                height: 220,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#151c10",
                border: "2px solid #3c4d22",
                borderRadius: 40,
                fontSize: 125,
                fontWeight: 800,
                color: "#c5fa45",
              }}
            >
              g.
            </div>

            <span
              style={{
                fontSize: 18,
                color: "#a1a1aa",
                letterSpacing: 5,
                marginTop: 25,
              }}
            >
              PORTFOLIO
            </span>
          </div>
        </div>
      </div>
    ),

    {
      ...size,
    }
  );
}
