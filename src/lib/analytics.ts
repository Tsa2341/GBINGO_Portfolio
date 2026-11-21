export type ConsentChoice = "granted" | "denied";

export const CONSENT_KEY = "gbingo-consent";
export const CONSENT_EVENT = "gbingo:open-consent";

type Gtag = (...args: unknown[]) => void;
type Clarity = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    clarity?: Clarity;
  }
}

export const analyticsConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
};

export const analyticsEnabled = Boolean(analyticsConfig.gtmId || analyticsConfig.gaId || analyticsConfig.clarityId);

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function applyConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
  window.clarity?.("consentv2", { ad_Storage: choice, analytics_Storage: choice });
  track("consent_update", { consent: choice });
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (analyticsConfig.gtmId) {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...params });
  } else {
    window.gtag?.("event", event, params);
  }
}
