import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { contentHooks } from "./revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Content" },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [{ name: "alt", type: "text", required: true }],
  upload: { mimeTypes: ["image/*"] },
};
