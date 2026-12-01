import React from "react";

export function PhoneIcon({ size = 42 }: { size?: number }) {
  return (
    <img
      src="/phone-premium.webp"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ display: "block", width: size, height: size, objectFit: "cover", borderRadius: 11 }}
    />
  );
}

export const phoneIconButtonStyle: React.CSSProperties = {
  width: 44,
  height: 44,
  minWidth: 44,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  border: "1px solid rgba(255,255,255,.16)",
  borderRadius: 12,
  background: "#16A34A",
  boxShadow: "0 3px 10px rgba(22,163,74,.22)",
  textDecoration: "none",
  cursor: "pointer",
  overflow: "hidden",
};
