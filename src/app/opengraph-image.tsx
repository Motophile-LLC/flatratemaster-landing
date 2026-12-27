import { ImageResponse } from "next/og";

export const alt =
  "Flat Rate Master — Track Every Flagged Hour. Catch Every Shorted Paycheck.";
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
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 55%, #064e3b 100%)",
          padding: "56px 64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(37, 99, 235, 0.2)",
              border: "2px solid rgba(96, 165, 250, 0.55)",
              color: "#93c5fd",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            FLAT RATE MASTER
          </div>
          <div
            style={{
              display: "flex",
              color: "#94a3b8",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            flatratemaster.com
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Track Every Flagged Hour. Catch Every Shorted Paycheck.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#cbd5e1",
              maxWidth: "980px",
            }}
          >
            Snap repair orders in the bay, track pay periods privately on your
            phone, and audit your shop pay sheet line-by-line before payday.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
          }}
        >
          {[
            "Photo RO Scan",
            "Pay-Sheet Audit",
            "VIN AI Diagnostics",
            "14-Day Free Trial",
          ].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 20px",
                borderRadius: "14px",
                background: "rgba(15, 23, 42, 0.85)",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                color: "#e2e8f0",
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
