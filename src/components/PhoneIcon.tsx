import React from "react";

export function PhoneIcon({ size = 25 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8.15 4.5c-.9 0-1.7.58-1.98 1.43l-1.1 3.3c-.34 1.02-.1 2.15.62 2.94l3.2 3.48a19.3 19.3 0 0 0 7.46 7.46l3.48 3.2c.79.72 1.92.96 2.94.62l3.3-1.1a2.08 2.08 0 0 0 1.43-1.98v-3.2c0-.95-.64-1.78-1.56-2.02l-4.3-1.12a2.1 2.1 0 0 0-2.08.65l-1.2 1.42a15.2 15.2 0 0 1-5.92-5.92l1.42-1.2a2.1 2.1 0 0 0 .65-2.08l-1.12-4.3A2.08 2.08 0 0 0 11.37 4.5h-3.2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const phoneIconButtonStyle: React.CSSProperties = {
  width: 42,
  height: 42,
  minWidth: 42,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  borderRadius: "50%",
  border: "1px solid rgba(148,163,184,.32)",
  background: "linear-gradient(145deg, #24364F, #101B2D)",
  color: "#E7F1FF",
  boxShadow: "0 2px 8px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.08)",
  textDecoration: "none",
  cursor: "pointer",
};
