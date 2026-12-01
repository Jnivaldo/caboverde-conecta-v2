import React from "react";

export function PhoneIcon({ size = 54 }: { size?: number }) {
  return (
    <img
      src="/phone-premium.webp"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{
        display: "block",
        width: size,
        height: size,
        objectFit: "contain",
        borderRadius: 0,
      }}
    />
  );
}

export const phoneIconButtonStyle: React.CSSProperties = {
  width: 54,
  height: 54,
  minWidth: 54,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  border: 0,
  borderRadius: 0,
  background: "transparent",
  boxShadow: "none",
  textDecoration: "none",
  cursor: "pointer",
  overflow: "visible",
};
