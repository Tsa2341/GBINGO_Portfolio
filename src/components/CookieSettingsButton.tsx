"use client";

import { analyticsEnabled, CONSENT_EVENT } from "@/lib/analytics";

export function CookieSettingsButton() {
  if (!analyticsEnabled) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}
      className="underline underline-offset-4 hover:text-white"
    >
      Cookie settings
    </button>
  );
}
