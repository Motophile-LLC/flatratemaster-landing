export const APP_URL = "https://app.flatratemaster.com";
export const MOTOPHILE_MERCH_URL = "https://motophileusa.com";

/**
 * Builds the CTA destination URL, forwarding a `?ref=` referral code (if
 * present on the current landing page URL) straight to the app's sign-up
 * page so the referral survives the click-through instead of getting lost
 * on the app's homepage.
 */
export function getSignUpUrl(refCode?: string | null): string {
  if (!refCode) return `${APP_URL}/sign-up`;
  return `${APP_URL}/sign-up?ref=${encodeURIComponent(refCode)}`;
}

export function getSignInUrl(): string {
  return `${APP_URL}/sign-in`;
}

export function getPartnerApplyUrl(): string {
  return `${APP_URL}/partner/apply`;
}

export function getPartnerPortalUrl(): string {
  return `${APP_URL}/partner`;
}
