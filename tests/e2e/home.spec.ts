import { expect, test } from "@playwright/test";
import { seed } from "../../scripts/seed/data";
import { blockThirdParty, dismissConsent } from "./utils";

test.beforeEach(async ({ page }) => {
  await blockThirdParty(page);
  await dismissConsent(page);
  await page.goto("/");
});

test("renders the CMS content", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1, name: seed.settings.tagline })).toBeVisible();
  for (const service of seed.services) {
    await expect(page.getByRole("heading", { level: 3, name: service.title })).toBeAttached();
  }
  await expect(page.locator("#projects article")).toHaveCount(seed.projects.length);
  await expect(page.getByRole("link", { name: seed.settings.phone })).toHaveAttribute("href", /^tel:/);
});

test("serves every partner logo from the CMS", async ({ page, request }) => {
  const logos = page.locator("#partners li:not([aria-hidden]) img");
  await expect(logos).toHaveCount(seed.partners.length);
  for (const partner of seed.partners) {
    await expect(page.locator("#partners").getByRole("img", { name: partner.name })).toBeAttached();
  }
  const res = await request.get("/api/media/file/copedu.jpg");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/");
});

test("filters projects by service and announces the count", async ({ page }) => {
  const group = page.getByRole("group", { name: "Filter projects by service" });
  await group.getByRole("button", { name: "Branding & Print" }).click();
  await expect(group.getByRole("button", { name: "Branding & Print" })).toHaveAttribute("aria-pressed", "true");
  const expected = seed.projects.filter((p) => p.category === "branding").length;
  await expect(page.locator("#projects article")).toHaveCount(expected);
  await expect(page.getByText(`Showing ${expected} project`)).toBeAttached();
});
