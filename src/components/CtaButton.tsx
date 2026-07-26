"use client";

import { ReactNode } from "react";
import { APP_URL } from "@/lib/constants";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";
import GoogleIcon from "./GoogleIcon";

type CtaButtonProps = {
  children: ReactNode;
  variant?: "lime" | "yellow";
  size?: "lg" | "md";
  className?: string;
  trackLabel?: string;
  showIcon?: boolean;
};

export default function CtaButton({
  children,
  variant = "lime",
  size = "lg",
  className = "",
  trackLabel,
  showIcon = true,
}: CtaButtonProps) {
  const colorClasses =
    variant === "lime"
      ? "bg-lime text-black hover:bg-lime/90 shadow-[0_0_25px_rgba(57,255,20,0.35)]"
      : "bg-yellow text-black hover:bg-yellow/90 shadow-[0_0_25px_rgba(255,204,0,0.35)]";

  const sizeClasses =
    size === "lg"
      ? "px-6 py-4 text-base sm:px-8 sm:py-5 sm:text-lg"
      : "px-5 py-3 text-sm sm:text-base";

  const handleClick = () => {
    trackEvent(ANALYTICS_EVENTS.GOOGLE_SSO_CLICKED, {
      label: trackLabel ?? "unknown",
    });
  };

  return (
    <a
      href={APP_URL}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-extrabold uppercase tracking-tight transition-transform duration-150 active:scale-95 hover:scale-[1.02] ${colorClasses} ${sizeClasses} ${className}`}
    >
      {showIcon && (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 shrink-0">
          <GoogleIcon className="h-4 w-4" />
        </span>
      )}
      {children}
    </a>
  );
}
