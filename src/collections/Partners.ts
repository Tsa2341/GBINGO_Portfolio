import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { contentHooks } from "./revalidate";

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: { singular: "Partner / Client", plural: "Partners & Clients" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "logo", "order"], group: "Content" },
  defaultSort: "order",
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media", required: true },
    { name: "website", type: "text" },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
