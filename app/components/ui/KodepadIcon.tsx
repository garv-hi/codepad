import React from "react";

interface KodepadIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function KodepadIcon({ size = 22, className = "text-white", ...props }: KodepadIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Background Sheet (Offset tab) */}
      <path
        d="M 7 7 V 6.5 A 4 4 0 0 1 11 2.5 H 17.5 A 4 4 0 0 1 21.5 6.5 V 13 A 4 4 0 0 1 17.5 17 H 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.4"
      />

      {/* Active Foreground Pad */}
      <rect
        x="2.5"
        y="7"
        width="14.5"
        height="14.5"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      {/* Terminal Code Prompt (> _) */}
      <path
        d="M 6.5 12.5 L 8.7 14.3 L 6.5 16.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 10.8 16.1 H 13.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
