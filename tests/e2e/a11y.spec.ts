import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { blockThirdParty, dismissConsent } from "./utils";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await blockThirdParty(page);
});

test("home page has no detectable accessibility violations", async ({ page }) => {
  await dismissConsent(page);
  await page.goto("/");
  await expect
    .poll(() => page.locator("#projects li").evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === "1")))
    .toBe(true);
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
});

test("cookie banner has no detectable accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Cookie preferences" })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('[aria-label="Cookie preferences"]').withTags(tags).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("project dialog has no detectable accessibility violations", async ({ page }) => {
  await dismissConsent(page);
  await page.goto("/#projects");
  await page.locator("#projects article button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect.poll(() => dialog.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  await expect.poll(() => page.locator('[data-lenis-prevent]').evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  const { violations } = await new AxeBuilder({ page }).include('[role="dialog"]').withTags(tags).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("quote form steps have no detectable accessibility violations", async ({ page }) => {
  await dismissConsent(page);
  await page.goto("/#quote");
  const scan = async () => (await new AxeBuilder({ page }).include("#quote").withTags(tags).analyze()).violations.map((v) => v.id);
  expect(await scan()).toEqual([]);
  await page.getByRole("button", { name: "Other supplies" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  expect(await scan()).toEqual([]);
  await page.getByLabel("Request details").fill("Ten reams of A4 paper please.");
  await page.getByRole("button", { name: "Continue" }).click();
  expect(await scan()).toEqual([]);
});
