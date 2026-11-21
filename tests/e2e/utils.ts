import type { APIRequestContext, Page } from "@playwright/test";
import { e2eEnv } from "../../playwright.config";

export async function blockThirdParty(page: Page) {
  await page.route(/googletagmanager\.com|google-analytics\.com|clarity\.ms/, (route) => route.abort());
}

export async function dismissConsent(page: Page) {
  await page.addInitScript(() => window.localStorage.setItem("gbingo-consent", "denied"));
}

export async function loginAsAdmin(request: APIRequestContext) {
  const res = await request.post("/api/users/login", {
    data: { email: e2eEnv.ADMIN_EMAIL, password: e2eEnv.ADMIN_PASSWORD },
  });
  if (!res.ok()) throw new Error(`Admin login failed: ${res.status()}`);
  const { token } = (await res.json()) as { token: string };
  return { Authorization: `JWT ${token}` };
}
