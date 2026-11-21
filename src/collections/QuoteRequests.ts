import type { CollectionConfig } from "payload";
import { loggedIn } from "./access";

export const quoteStatuses = [
  { label: "New", value: "new" },
  { label: "In progress", value: "in_progress" },
  { label: "Quoted", value: "quoted" },
  { label: "Won", value: "won" },
  { label: "Lost", value: "lost" },
];

export const QuoteRequests: CollectionConfig = {
  slug: "quote-requests",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "organisation", "services", "status", "resolved", "createdAt"],
    listSearchableFields: ["name", "organisation", "email", "phone", "details"],
    group: "Inbox",
    description: "Requests sent from the website. Only signed-in staff can see these.",
  },
  defaultSort: "-createdAt",
  access: { read: loggedIn, create: () => false, update: loggedIn, delete: loggedIn },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { readOnly: true } },
        { name: "organisation", type: "text", admin: { readOnly: true } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", required: true, admin: { readOnly: true } },
        { name: "phone", type: "text", admin: { readOnly: true } },
      ],
    },
    { name: "services", type: "text", hasMany: true, required: true, admin: { readOnly: true } },
    { name: "details", type: "textarea", required: true, admin: { readOnly: true } },
    {
      name: "status",
      type: "select",
      options: quoteStatuses,
      defaultValue: "new",
      required: true,
      index: true,
      admin: { position: "sidebar" },
    },
    {
      name: "resolved",
      type: "checkbox",
      defaultValue: false,
      index: true,
      admin: { position: "sidebar" },
    },
    { name: "notes", label: "Internal notes", type: "textarea", admin: { position: "sidebar" } },
  ],
};
