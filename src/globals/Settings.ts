import type { GlobalConfig } from "payload";
import { revalidateGlobal } from "../collections/revalidate";

export const Settings: GlobalConfig = {
  slug: "settings",
  label: "Company Settings",
  admin: { group: "Content" },
  access: { read: () => true, update: ({ req }) => Boolean(req.user) },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Company",
          fields: [
            { name: "companyName", type: "text", required: true },
            { name: "tagline", type: "text", required: true, admin: { description: "Hero headline" } },
            { name: "intro", type: "textarea", required: true },
            { name: "mission", type: "textarea", required: true },
            { name: "vision", type: "textarea", required: true },
            { name: "values", label: "Core values", type: "text", hasMany: true, required: true },
            { name: "advantages", label: "Competitive advantages", type: "text", hasMany: true, required: true },
            { name: "clients", label: "Target client sectors", type: "text", hasMany: true, required: true },
          ],
        },
        {
          label: "Contact",
          fields: [
            { name: "phone", type: "text", required: true },
            {
              name: "whatsapp",
              type: "text",
              required: true,
              admin: { description: "Digits only with country code, e.g. 250788479284" },
              validate: (v: unknown) => (typeof v === "string" && /^\d+$/.test(v)) || "Digits only",
            },
            { name: "email", type: "email", required: true },
            { name: "address", type: "text", required: true },
            { name: "registration", type: "text", required: true },
            { name: "founded", type: "text", required: true },
            { name: "director", label: "Managing Director", type: "text", required: true },
          ],
        },
        {
          label: "Stats",
          fields: [
            {
              name: "stats",
              type: "array",
              required: true,
              fields: [
                { name: "label", type: "text", required: true },
                { name: "value", type: "number", required: true },
                { name: "suffix", type: "text" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
