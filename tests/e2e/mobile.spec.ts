import { expect, test } from "@playwright/test";
import { blockThirdParty, dismissConsent } from "./utils";

test.beforeEach(async ({ page }) => {
  await blockThirdParty(page);
  await dismissConsent(page);
  await page.goto("/");
});

test("mobile menu opens, exposes its state and closes with Escape", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  const close = page.getByRole("button", { name: "Close menu" });
  await expect(close).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mobile-menu").getByRole("link", { name: "Projects" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("page does not scroll horizontally on a phone", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
