/**
 * Lightweight custom event tracker.
 *
 * Wraps Vercel Analytics' `track()` when available (via @vercel/analytics),
 * and no-ops safely everywhere else (SSR, ad-blockers, local dev without
 * the Analytics provider). Keeps event names centralized so they're easy
 * to wire up to a dashboard later.
 */

export const ANALYTICS_EVENTS = {
  GOOGLE_SSO_CLICKED: "Google SSO Clicked",
  SIGN_IN_CLICKED: "Sign In Clicked",
  HERO_VIDEO_UNMUTED: "Hero Video Unmuted",
  HERO_VIDEO_REPLAYED: "Hero Video Replayed",
} as const;

export type AnalyticsEventName =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

type EventProps = Record<string, string | number | boolean | null>;

export function trackEvent(name: AnalyticsEventName, props?: EventProps): void {
  if (typeof window === "undefined") return;

  try {
    // If @vercel/analytics' <Analytics /> is mounted, it exposes `va` on window.
    const w = window as unknown as {
      va?: (event: "event", name: string, props?: EventProps) => void;
    };
    if (typeof w.va === "function") {
      w.va("event", name, props);
      return;
    }
  } catch {
    // ignore analytics errors, never block UX
  }

  if (process.env.NODE_ENV !== "production") {
    console.log(`[analytics] ${name}`, props ?? {});
  }
}
