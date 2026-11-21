import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import manifest from "@/app/manifest";
import { siteUrl } from "@/lib/site";

describe("robots", () => {
  it("allows the site, blocks the admin and API, and points to the sitemap", () => {
    const r = robots();
    expect(r.rules).toEqual([{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }]);
    expect(r.sitemap).toBe(`${siteUrl}/sitemap.xml`);
  });
});

describe("sitemap", () => {
  it("lists the home page with an absolute URL", () => {
    expect(sitemap()).toEqual([{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }]);
  });
});

describe("manifest", () => {
  it("names the app and provides icons", () => {
    const m = manifest();
    expect(m.name).toBe("G.BINGO Ltd");
    expect(m.start_url).toBe("/");
    expect(m.icons?.map((i) => i.src)).toEqual(["/icon.svg", "/apple-icon"]);
  });
});
