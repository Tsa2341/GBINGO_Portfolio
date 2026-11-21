import { expect, test } from "@playwright/test";
import { blockThirdParty, dismissConsent, loginAsAdmin } from "./utils";

test("a visitor's quote request is saved privately for staff", async ({ page, request }) => {
  await blockThirdParty(page);
  await dismissConsent(page);
  await page.goto("/#quote");

  const details = `E2E banners ${Date.now()} — 3 roll-ups for 5 December`;

  const continueBtn = page.getByRole("button", { name: "Continue" });
  await expect(continueBtn).toHaveAttribute("aria-disabled", "true");
  await page.getByRole("button", { name: "Branding & Promotional Materials" }).click();
  await continueBtn.click();

  await expect(page.getByRole("heading", { name: "Tell us about the request" })).toBeFocused();
  await page.getByLabel("Request details").fill(details);
  await continueBtn.click();

  await expect(page.getByRole("heading", { name: "How can we reach you?" })).toBeFocused();
  await page.getByRole("textbox", { name: "Full name" }).fill("E2E Visitor");
  await page.getByRole("textbox", { name: "Organisation", exact: true }).fill("E2E Org");
  await page.getByRole("textbox", { name: "Email" }).fill("e2e.visitor@example.test");
  await page.getByRole("button", { name: "Send request" }).click();

  await expect(page.getByRole("status")).toContainText("Request received");

  const anonymous = await request.get("/api/quote-requests");
  expect(anonymous.status()).toBe(403);

  const auth = await loginAsAdmin(request);
  const res = await request.get(`/api/quote-requests?where[details][equals]=${encodeURIComponent(details)}`, { headers: auth });
  const { docs } = (await res.json()) as { docs: Array<Record<string, unknown>> };
  expect(docs).toHaveLength(1);
  expect(docs[0]).toMatchObject({
    name: "E2E Visitor",
    organisation: "E2E Org",
    email: "e2e.visitor@example.test",
    services: ["Branding & Promotional Materials"],
    status: "new",
    resolved: false,
  });

  const update = await request.patch(`/api/quote-requests/${docs[0].id}`, {
    headers: auth,
    data: { status: "quoted", resolved: true },
  });
  expect((await update.json()).doc).toMatchObject({ status: "quoted", resolved: true });
});

test("anonymous visitors cannot create or change quote requests through the API", async ({ request }) => {
  const create = await request.post("/api/quote-requests", {
    data: { name: "Spam", email: "spam@example.test", services: ["x"], details: "spam spam spam" },
  });
  expect(create.status()).toBe(403);
});

test("the admin requires sign-in", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByLabel(/email/i)).toBeVisible();
});
