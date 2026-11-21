import { describe, expect, it } from "vitest";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { seed } from "../../scripts/seed/data";

const content = { settings: seed.settings, services: seed.services, projects: [], partners: [] };

describe("buildJsonLd", () => {
  const data = buildJsonLd(content);
  const [org, website] = data["@graph"];

  it("describes the company as an Organization and LocalBusiness in Kigali", () => {
    expect(org["@type"]).toEqual(["Organization", "LocalBusiness"]);
    expect(org.name).toBe(seed.settings.companyName);
    expect(org.telephone).toBe(seed.settings.phone);
    expect(org.email).toBe(seed.settings.email);
    expect(org.address).toMatchObject({ addressLocality: "Kigali", addressCountry: "RW" });
    expect(org.founder).toMatchObject({ name: seed.settings.director });
  });

  it("lists every service as an offer", () => {
    const offers = org.hasOfferCatalog!.itemListElement.map((o: { itemOffered: { name: string } }) => o.itemOffered.name);
    expect(offers).toEqual(seed.services.map((s) => s.title));
  });

  it("links the website to the organization", () => {
    expect(website["@type"]).toBe("WebSite");
    expect(website.publisher).toEqual({ "@id": org["@id"] });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so CMS text cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out).name).toBe("</script><script>alert(1)</script>");
  });
});
