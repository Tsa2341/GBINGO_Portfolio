import { expect, test } from "@playwright/test";
import { blockThirdParty } from "./utils";

type Win = Window & { dataLayer?: unknown[] };

const consentCalls = (page: import("@playwright/test").Page) =>
  page.evaluate(() =>
    ((window as Win).dataLayer ?? [])
      .map((entry) => Array.from(entry as ArrayLike<unknown>))
      .filter((args) => args[0] === "consent"),
  );

test.beforeEach(async ({ page }) => {
  await blockThirdParty(page);
});

test("analytics consent defaults to denied before the visitor chooses", async ({ page }) => {
  await page.goto("/");
  const calls = await consentCalls(page);
  expect(calls[0]).toEqual([
    "consent",
    "default",
    expect.objectContaining({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    }),
  ]);
});

test("accepting updates consent, hides the banner and is remembered", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookie preferences" });
  await banner.getByRole("button", { name: "Accept analytics" }).click();
  await expect(banner).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem("gbingo-consent"))).toBe("granted");
  expect(await consentCalls(page)).toContainEqual(["consent", "update", expect.objectContaining({ analytics_storage: "granted" })]);

  await page.reload();
  await expect(banner).toBeHidden();
  expect((await consentCalls(page))[0]).toEqual(["consent", "default", expect.objectContaining({ analytics_storage: "granted" })]);
});

test("declining is remembered and cookie settings reopen the banner", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookie preferences" });
  await banner.getByRole("button", { name: "Decline" }).click();
  await expect(banner).toBeHidden();

  await page.reload();
  await expect(banner).toBeHidden();
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(banner).toBeVisible();
});

test("submitting a quote sends a generate_lead event", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gbingo-consent", "granted"));
  await page.goto("/#quote");
  await page.getByRole("button", { name: "IT Equipment Supply & Maintenance" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Request details").fill("Two laptops and a network printer.");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Lead Tracker");
  await page.getByRole("textbox", { name: "Email" }).fill("lead@example.test");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByRole("status")).toContainText("Request received");

  const events = await page.evaluate(() =>
    ((window as Win).dataLayer ?? []).map((e) => Array.from(e as ArrayLike<unknown>)).filter((a) => a[0] === "event"),
  );
  expect(events).toContainEqual(["event", "generate_lead", expect.objectContaining({ lead_source: "website_quote_form" })]);
  expect(events.map((e) => e[1])).toEqual(expect.arrayContaining(["form_start", "quote_step"]));
});
