import { ImageResponse } from "next/og";

export const alt = "Utkarsh Services appliance repair in Delhi";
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
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #07131f 0%, #0c2936 60%, #0f766e 100%)",
          color: "#ffffff",
          padding: "70px 78px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div
            style={{
              width: "92px",
              height: "92px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "20px",
              background: "#d8a24a",
              color: "#07131f",
              fontSize: "38px",
              fontWeight: 900,
            }}
          >
            US
          </div>
          <div style={{ fontSize: "42px", fontWeight: 800 }}>
            Utkarsh Services
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              maxWidth: "1000px",
              fontSize: "72px",
              lineHeight: 1.05,
              fontWeight: 900,
            }}
          >
            Appliance Repair in Delhi
          </div>
          <div style={{ color: "#e8dfcf", fontSize: "30px" }}>
            AC · Fridge · Geyser · Washing Machine · Microwave
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "25px" }}>
          <span>Doorstep service from Sant Nagar, Burari, Delhi</span>
          <span>+91 92175 58485</span>
        </div>
      </div>
    ),
    size,
  );
}
