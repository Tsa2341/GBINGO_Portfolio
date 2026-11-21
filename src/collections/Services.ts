import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { categoryOptions } from "./categories";
import { contentHooks } from "./revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  admin: { useAsTitle: "title", defaultColumns: ["title", "key", "order"], group: "Content" },
  defaultSort: "order",
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    { name: "key", label: "Category", type: "select", options: categoryOptions, required: true, unique: true },
    { name: "summary", type: "textarea", required: true },
    { name: "items", type: "text", hasMany: true, required: true },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
