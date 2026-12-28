import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Original geometric TechBridge mark & wordmark.
 * Two interlocking bridge spans representing people, technology, and opportunity.
 * Replace this component's SVG if an official brand asset is introduced later.
 */
export function TechBridgeLogo({ variant = "light", className = "" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-slate-950";
  const subColor = variant === "light" ? "text-slate-400" : "text-slate-500";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={variant === "light" ? "#112240" : "#07111F"}
        />
        {/* Left bridge pier & arch */}
        <path
          d="M8 25V15C8 11.6863 10.6863 9 14 9H18"
          stroke="#3B82F6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Right bridge pier & opposing arch */}
        <path
          d="M28 11V21C28 24.3137 25.3137 27 22 27H18"
          stroke="#14B8A6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Central connection node */}
        <circle cx="18" cy="18" r="2.75" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
          TechBridge
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.18em] ${subColor}`}>
          Africa
        </span>
      </span>
    </span>
  );
}
