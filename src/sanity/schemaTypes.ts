import { defineArrayMember, defineField, defineType } from "sanity";

const categories = [
  { title: "Stationery & Office Supplies", value: "stationery" },
  { title: "Branding & Promotional", value: "branding" },
  { title: "IT Equipment & Support", value: "it" },
  { title: "General Supplies", value: "general" },
];

const stringList = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });

export const settings = defineType({
  name: "settings",
  title: "Company Settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string", description: "Hero headline" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "mission", type: "text", rows: 3 }),
    defineField({ name: "vision", type: "text", rows: 3 }),
    stringList("values", "Core values"),
    stringList("advantages", "Competitive advantages"),
    stringList("clients", "Target client sectors"),
    defineField({ name: "phone", type: "string" }),
    defineField({
      name: "whatsapp",
      type: "string",
      description: "Digits only with country code, e.g. 250788479284",
      validation: (r) => r.regex(/^\d+$/),
    }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "address", type: "string" }),
    defineField({ name: "registration", type: "string" }),
    defineField({ name: "founded", type: "string" }),
    defineField({ name: "director", type: "string", title: "Managing Director" }),
    defineField({
      name: "stats",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "value", type: "number" }),
            defineField({ name: "suffix", type: "string" }),
          ],
        }),
      ],
    }),
  ],
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "key",
      title: "Category",
      type: "string",
      options: { list: categories },
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", type: "text", rows: 2 }),
    stringList("items", "Items"),
    defineField({ name: "order", type: "number" }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

export const partner = defineType({
  name: "partner",
  title: "Partner / Client",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "logo", type: "image", validation: (r) => r.required() }),
    defineField({ name: "website", type: "url" }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "name", media: "logo" } },
});

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "client", type: "reference", to: [{ type: "partner" }] }),
    defineField({
      name: "category",
      type: "string",
      options: { list: categories },
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "highlight", type: "string", description: "Short badge, e.g. “1,000 copies printed”" }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "title", subtitle: "client.name", media: "client.logo" } },
});

export const schemaTypes = [settings, service, partner, project];
