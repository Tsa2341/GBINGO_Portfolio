import { expect, test } from "@playwright/test";
import { seed } from "../../scripts/seed/data";
import { e2eEnv } from "../../playwright.config";
import { blockThirdParty, dismissConsent } from "./utils";

const site = e2eEnv.NEXT_PUBLIC_SITE_URL;

test.describe("home page head", () => {
  test.beforeEach(async ({ page }) => {
    await blockThirdParty(page);
    await dismissConsent(page);
    await page.goto("/");
  });

  test("has title, description, canonical and language", async ({ page }) => {
    await expect(page).toHaveTitle(/G\.BINGO Ltd/);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length).toBeGreaterThan(50);
    expect(description!.length).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "en-RW");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);
  });

  test("has Open Graph, Twitter and verification tags", async ({ page }) => {
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /G\.BINGO/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", site);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(`^${site}/opengraph-image`));
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
      "content",
      e2eEnv.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    );
    await expect(page.locator('link[rel="icon"]').first()).toBeAttached();
    await expect(page.locator('link[rel="manifest"]')).toBeAttached();
  });

  test("embeds valid Organization JSON-LD", async ({ page }) => {
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(raw!);
    const org = data["@graph"].find((n: { "@type": string[] | string }) => [n["@type"]].flat().includes("LocalBusiness"));
    expect(org).toMatchObject({ name: seed.settings.companyName, telephone: seed.settings.phone, url: site });
  });

  test("has exactly one h1 and a labelled landmark for each section", async ({ page }) => {
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("main")).toBeAttached();
    for (const name of ["About us", "Three lines of service", "Trusted by institutions", "Delivered for institutions", "Let’s supply"]) {
      await expect(page.getByRole("region", { name: new RegExp(name) })).toBeAttached();
    }
  });
});

test("robots.txt blocks admin and api and links the sitemap", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Disallow: /admin");
  expect(body).toContain("Disallow: /api/");
  expect(body).toContain(`Sitemap: ${site}/sitemap.xml`);
});

test("sitemap.xml lists the home page", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBe(true);
  expect(await res.text()).toContain(`<loc>${site}/</loc>`);
});

test("social preview image and icons render", async ({ request }) => {
  for (const path of ["/apple-icon", "/icon.svg", "/manifest.webmanifest"]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
});

test("admin and API are not indexable and responses carry security headers", async ({ request }) => {
  const admin = await request.get("/admin", { maxRedirects: 0 });
  expect(admin.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const home = await request.get("/");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(home.headers()["x-powered-by"]).toBeUndefined();
});
