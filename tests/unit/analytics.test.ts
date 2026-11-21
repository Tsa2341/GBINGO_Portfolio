import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function fakeWindow() {
  const store = new Map<string, string>();
  return {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    },
    gtag: vi.fn(),
    clarity: vi.fn(),
    dataLayer: [] as unknown[],
  };
}

async function load(env: Record<string, string> = {}) {
  vi.resetModules();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import("@/lib/analytics");
}

describe("analytics helpers", () => {
  let win: ReturnType<typeof fakeWindow>;

  beforeEach(() => {
    win = fakeWindow();
    vi.stubGlobal("window", win);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("is disabled when no analytics IDs are set", async () => {
    const a = await load({ NEXT_PUBLIC_GTM_ID: "", NEXT_PUBLIC_GA_ID: "", NEXT_PUBLIC_CLARITY_ID: "" });
    expect(a.analyticsEnabled).toBe(false);
  });

  it("reads only valid stored consent", async () => {
    const a = await load();
    expect(a.readConsent()).toBeNull();
    win.localStorage.setItem(a.CONSENT_KEY, "granted");
    expect(a.readConsent()).toBe("granted");
    win.localStorage.setItem(a.CONSENT_KEY, "maybe");
    expect(a.readConsent()).toBeNull();
  });

  it("stores consent and updates Google Consent Mode v2 and Clarity", async () => {
    const a = await load({ NEXT_PUBLIC_GA_ID: "G-TEST" });
    a.applyConsent("granted");
    expect(win.localStorage.getItem(a.CONSENT_KEY)).toBe("granted");
    expect(win.gtag).toHaveBeenCalledWith("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });
    expect(win.clarity).toHaveBeenCalledWith("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
  });

  it("sends events through gtag when only GA4 is configured", async () => {
    const a = await load({ NEXT_PUBLIC_GA_ID: "G-TEST", NEXT_PUBLIC_GTM_ID: "" });
    a.track("generate_lead", { lead_source: "website_quote_form" });
    expect(win.gtag).toHaveBeenCalledWith("event", "generate_lead", { lead_source: "website_quote_form" });
    expect(win.dataLayer).toEqual([]);
  });

  it("pushes events to the dataLayer when Tag Manager is configured", async () => {
    const a = await load({ NEXT_PUBLIC_GTM_ID: "GTM-TEST" });
    a.track("contact", { method: "phone" });
    expect(win.dataLayer).toEqual([{ event: "contact", method: "phone" }]);
    expect(win.gtag).not.toHaveBeenCalled();
  });
});
