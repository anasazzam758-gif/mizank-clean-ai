import React from "react";

interface MizanLogoProps {
  className?: string;
  size?: number;
}

export function MizanLogo({ className = "", size = 36 }: MizanLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mizan Logo"
    >
      {/* Rounded geometric container */}
      <rect width="48" height="48" rx="14" fill="#0F3D26" />
      {/* Left & Right balanced pillars of the M */}
      <path
        d="M12 34V16.5C12 15.1 13.6 14.3 14.7 15.2L24 23L33.3 15.2C34.4 14.3 36 15.1 36 16.5V34"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle leaf / balance arc under the V of the M */}
      <path
        d="M18.5 29.5C20.2 31.2 22 32 24 32C26 32 27.8 31.2 29.5 29.5"
        stroke="#22C55E"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Vibrant Orange balance focal point */}
      <circle cx="24" cy="14" r="3" fill="#F97316" />
    </svg>
  );
}