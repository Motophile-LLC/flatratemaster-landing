"use client";

import { ReactNode, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getSignUpUrl } from "@/lib/constants";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";
import GoogleIcon from "./GoogleIcon";
import AppleIcon from "./AppleIcon";

type CtaButtonProps = {
  children: ReactNode;
  variant?: "lime" | "yellow";
  size?: "lg" | "md";
  className?: string;
  trackLabel?: string;
  showIcon?: boolean;
};

function CtaButtonInner({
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

  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref");
  const href = getSignUpUrl(refCode);

  const handleClick = () => {
    trackEvent(ANALYTICS_EVENTS.GOOGLE_SSO_CLICKED, {
      label: trackLabel ?? "unknown",
      ref: refCode ?? null,
    });
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-extrabold uppercase tracking-tight transition-transform duration-150 active:scale-95 hover:scale-[1.02] ${colorClasses} ${sizeClasses} ${className}`}
    >
      {showIcon && (
        <div className="flex gap-1 shrink-0">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5">
            <GoogleIcon className="h-4 w-4" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5">
            <AppleIcon className="h-4 w-4 text-black" />
          </span>
        </div>
      )}
      {children}
    </a>
  );
}

export default function CtaButton(props: CtaButtonProps) {
  return (
    <Suspense fallback={<CtaButtonFallback {...props} />}>
      <CtaButtonInner {...props} />
    </Suspense>
  );
}

// Rendered momentarily during the initial static/server pass, before
// useSearchParams resolves on the client. Points at the plain sign-up URL
// (no ref) so there's never a broken/empty href.
function CtaButtonFallback({
  children,
  variant = "lime",
  size = "lg",
  className = "",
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

  return (
    <a
      href={getSignUpUrl(null)}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-extrabold uppercase tracking-tight transition-transform duration-150 active:scale-95 hover:scale-[1.02] ${colorClasses} ${sizeClasses} ${className}`}
    >
      {showIcon && (
        <div className="flex gap-1 shrink-0">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5">
            <GoogleIcon className="h-4 w-4" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5">
            <AppleIcon className="h-4 w-4 text-black" />
          </span>
        </div>
      )}
      {children}
    </a>
  );
}

