import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import { CONTENT_TAG } from "@/collections/revalidate";
import type { Media, Partner } from "@/payload-types";
import type { ServiceCategory, SiteContent } from "./types";

const mediaUrl = (m: number | Media | null | undefined) => (m && typeof m === "object" ? (m.url ?? undefined) : undefined);

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);

  const payload = await getPayload({ config });
  const [settings, services, projects, partners] = await Promise.all([
    payload.findGlobal({ slug: "settings" }),
    payload.find({ collection: "services", sort: "order", limit: 50, pagination: false }),
    payload.find({ collection: "projects", sort: "order", limit: 100, pagination: false, depth: 2 }),
    payload.find({ collection: "partners", sort: "order", limit: 100, pagination: false }),
  ]);

  const missing = [
    !settings.companyName && "Company Settings",
    !services.docs.length && "Services",
    !projects.docs.length && "Projects",
    !partners.docs.length && "Partners",
  ].filter(Boolean);
  if (missing.length) throw new Error(`CMS content missing: ${missing.join(", ")}. Run \`pnpm seed\`.`);

  return {
    settings: {
      companyName: settings.companyName,
      tagline: settings.tagline,
      intro: settings.intro,
      mission: settings.mission,
      vision: settings.vision,
      values: settings.values ?? [],
      advantages: settings.advantages ?? [],
      clients: settings.clients ?? [],
      phone: settings.phone,
      whatsapp: settings.whatsapp,
      email: settings.email,
      address: settings.address,
      registration: settings.registration,
      founded: settings.founded,
      director: settings.director,
      stats: (settings.stats ?? []).map((s) => ({ label: s.label, value: s.value, suffix: s.suffix ?? undefined })),
    },
    services: services.docs.map((s) => ({
      key: s.key as ServiceCategory,
      title: s.title,
      summary: s.summary,
      items: s.items ?? [],
    })),
    projects: projects.docs.map((p) => {
      const client = typeof p.client === "object" ? (p.client as Partner) : undefined;
      return {
        title: p.title,
        client: client?.name ?? "",
        category: p.category as ServiceCategory,
        summary: p.summary,
        highlight: p.highlight ?? undefined,
        logo: mediaUrl(client?.logo),
      };
    }),
    partners: partners.docs.flatMap((p) => {
      const logo = mediaUrl(p.logo);
      return logo ? [{ name: p.name, logo, website: p.website ?? undefined }] : [];
    }),
  };
}
