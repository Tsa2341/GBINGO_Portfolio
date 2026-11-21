import { expect, test } from "@playwright/test";
import { blockThirdParty, dismissConsent } from "./utils";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await blockThirdParty(page);
  await dismissConsent(page);
  await page.goto("/");
});

test("skip link is the first stop and moves focus to the main content", async ({ page }) => {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("project dialog traps focus, closes with Escape and returns focus", async ({ page }) => {
  const trigger = page.locator("#projects article button").first();
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const close = dialog.getByRole("button", { name: "Close project details" });
  await expect(close).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("link", { name: "Start a similar project" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Start a similar project" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("partner logo animation can be paused", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Pause logo animation" });
  await toggle.click();
  await expect(page.getByRole("button", { name: "Play logo animation" })).toHaveAttribute("aria-pressed", "true");
});
