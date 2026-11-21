import path from "node:path";
import { getPayload } from "payload";
import config from "@payload-config";
import { seed } from "./data";

const payload = await getPayload({ config });
const ctx = () => ({ skipRevalidate: true });
const logosDir = path.resolve(import.meta.dirname, "logos");

async function upsert(
  collection: "partners" | "services" | "projects",
  where: Record<string, { equals: string | number }>,
  data: Record<string, unknown>,
): Promise<{ id: number }> {
  const existing = await payload.find({ collection, where, limit: 1, context: ctx() });
  const doc = existing.docs[0];
  return doc
    ? payload.update({ collection, id: doc.id, data: data as never, context: ctx() })
    : payload.create({ collection, data: data as never, context: ctx() });
}

const { totalDocs: userCount } = await payload.count({ collection: "users", overrideAccess: true });
if (userCount === 0) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) {
    throw new Error("No admin user exists: set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) to create one.");
  }
  await payload.create({ collection: "users", data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD }, context: ctx() });
  payload.logger.info(`Created admin user ${ADMIN_EMAIL}`);
}

const partnerIds = new Map<string, number>();
for (const [order, p] of seed.partners.entries()) {
  const filePath = path.join(logosDir, p.file);
  const data = { alt: `${p.name} logo` };
  const found = await payload.find({ collection: "media", where: { filename: { equals: p.file } }, limit: 1, context: ctx() });
  const existing = found.docs[0];
  const logo = existing
    ? await payload.update({ collection: "media", id: existing.id, data, filePath, overwriteExistingFiles: true, context: ctx() })
    : await payload.create({ collection: "media", data, filePath, context: ctx() });
  const partner = await upsert("partners", { name: { equals: p.name } }, { name: p.name, logo: logo.id, order });
  partnerIds.set(p.id, partner.id);
}

await payload.updateGlobal({ slug: "settings", data: seed.settings, context: ctx() });

for (const [order, s] of seed.services.entries()) {
  await upsert("services", { key: { equals: s.key } }, { ...s, order });
}

for (const [order, { partner, ...p }] of seed.projects.entries()) {
  const client = partnerIds.get(partner);
  if (!client) throw new Error(`Unknown partner "${partner}" in seed data`);
  await upsert("projects", { client: { equals: client } }, { ...p, client, order });
}

payload.logger.info(
  `Seeded settings, ${seed.services.length} services, ${seed.partners.length} partners, ${seed.projects.length} projects.`,
);
process.exit(0);
