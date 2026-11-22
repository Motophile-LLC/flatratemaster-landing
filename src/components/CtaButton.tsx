"use client";

import { ReactNode, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getSignUpUrl } from "@/lib/constants";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";
import GoogleIcon from "./GoogleIcon";
import AppleIcon from "./AppleIcon";

type CtaButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "emerald";
  size?: "lg" | "md";
  className?: string;
  trackLabel?: string;
  showIcon?: boolean;
};

const VARIANT_CLASSES: Record<NonNullable<CtaButtonProps["variant"]>, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-500 border border-blue-400/30 shadow-lg shadow-blue-600/25",
  emerald:
    "bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-400/30 shadow-lg shadow-emerald-600/25",
  secondary:
    "bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-600",
};

const SIZE_CLASSES: Record<NonNullable<CtaButtonProps["size"]>, string> = {
  lg: "min-h-13 px-6 py-3.5 text-base sm:px-7 sm:py-4",
  md: "min-h-11 px-4 py-2.5 text-sm sm:px-5 sm:text-base",
};

function ProviderBadges() {
  return (
    <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 shadow-xs">
        <GoogleIcon className="h-4 w-4" />
      </span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 shadow-xs">
        <AppleIcon className="h-4 w-4 text-slate-950" />
      </span>
    </span>
  );
}

function CtaButtonInner({
  children,
  variant = "primary",
  size = "lg",
  className = "",
  trackLabel,
  showIcon = true,
}: CtaButtonProps) {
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
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl font-bold tracking-tight transition-colors motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.99] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {showIcon && <ProviderBadges />}
      <span>{children}</span>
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
  variant = "primary",
  size = "lg",
  className = "",
  showIcon = true,
}: CtaButtonProps) {
  return (
    <a
      href={getSignUpUrl(null)}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl font-bold tracking-tight transition-colors motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.99] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {showIcon && <ProviderBadges />}
      <span>{children}</span>
    </a>
  );
}

