import { cacheLife, cacheTag } from "next/cache";
import { createClient, defineQuery } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import { fallbackContent } from "./fallback";
import type { Partner, Project, Service, Settings, SiteContent } from "./types";

const query = defineQuery(`{
  "settings": *[_id == "settings"][0]{
    companyName, tagline, intro, mission, vision, values, advantages, clients,
    phone, whatsapp, email, address, registration, founded, director, stats
  },
  "services": *[_type == "service"] | order(order asc){ key, title, summary, items },
  "projects": *[_type == "project"] | order(order asc){
    title, category, summary, highlight,
    "client": client->name, "logo": client->logo.asset->url
  },
  "partners": *[_type == "partner"] | order(order asc){ name, website, "logo": logo.asset->url }
}`);

type Raw = {
  settings: Partial<Settings> | null;
  services: Service[];
  projects: Project[];
  partners: Partner[];
};

const pickList = <T,>(list: T[] | undefined, fallback: T[]) => (list && list.length ? list : fallback);

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");

  if (!isSanityConfigured) return fallbackContent;

  try {
    const client = createClient({ projectId, dataset, apiVersion, useCdn: true });
    const data = await client.fetch<Raw>(query);
    const settings = Object.fromEntries(
      Object.entries(data.settings ?? {}).filter(([, v]) => v !== null && v !== ""),
    );
    return {
      settings: { ...fallbackContent.settings, ...settings },
      services: pickList(data.services, fallbackContent.services),
      projects: pickList(data.projects, fallbackContent.projects),
      partners: pickList(data.partners, fallbackContent.partners),
    };
  } catch (error) {
    console.error("Sanity fetch failed, using fallback content", error);
    return fallbackContent;
  }
}
