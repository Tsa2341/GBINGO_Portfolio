import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { categoryOptions } from "./categories";
import { contentHooks } from "./revalidate";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title", defaultColumns: ["title", "client", "category", "order"], group: "Content" },
  defaultSort: "order",
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    { name: "client", type: "relationship", relationTo: "partners", required: true },
    { name: "category", type: "select", options: categoryOptions, required: true },
    { name: "summary", type: "textarea", required: true },
    { name: "highlight", type: "text", admin: { description: "Short badge, e.g. “1,000 copies printed”" } },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
