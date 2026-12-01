import React from "react";

const WHATSAPP_LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/4/4c/WhatsApp_Logo_green.svg";

export function WhatsAppIcon({ size = 26 }: { size?: number }) {
  return (
    <img
      src={WHATSAPP_LOGO_URL}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      style={{
        display: "block",
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        objectFit: "contain",
      }}
    />
  );
}

export const whatsappIconButtonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 42,
  height: 42,
  minWidth: 42,
  flex: "0 0 42px",
  padding: 0,
  border: "1px solid rgba(37, 211, 102, 0.3)",
  borderRadius: 999,
  backgroundColor: "#E9FFF1",
  color: "#166534",
  textDecoration: "none",
  cursor: "pointer",
  boxShadow: "0 3px 10px rgba(0, 0, 0, 0.16)",
};
