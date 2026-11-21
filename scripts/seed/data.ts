import type { Service, ServiceCategory, Settings } from "../../src/lib/types";

type SeedPartner = { id: string; name: string; file: string };
type SeedProject = { title: string; partner: string; category: ServiceCategory; summary: string; highlight?: string };

export const seed: { settings: Settings; services: Service[]; projects: SeedProject[]; partners: SeedPartner[] } = {
  settings: {
    companyName: "G.BINGO Ltd",
    tagline: "Supplies, branding and IT that keep organisations moving.",
    intro:
      "G.BINGO Limited is a Rwandan company delivering office supplies, branding and promotional materials, and information technology solutions to financial institutions, government entities, private organisations and development partners.",
    mission:
      "To provide dependable and innovative services in IT solutions, branding, and office supplies that help organisations operate efficiently and grow sustainably.",
    vision:
      "To become a trusted supplier of technology solutions, business materials, and branding services in Rwanda and the East African region.",
    values: ["Integrity", "Professionalism", "Innovation", "Customer Satisfaction", "Reliability"],
    advantages: [
      "Professional and reliable service delivery",
      "Affordable and competitive pricing",
      "Skilled technical support",
      "Timely delivery of supplies",
      "Customer-focused solutions",
    ],
    clients: [
      "Banks & financial institutions",
      "Government institutions",
      "Private companies",
      "NGOs & development organisations",
      "Educational institutions",
    ],
    phone: "+250 788 479 284",
    whatsapp: "250788479284",
    email: "jyezakuzwe@gmail.com",
    address: "Nyarugenge District, Kigali City, Rwanda",
    registration: "Company code 111645622",
    founded: "2020",
    director: "Jean De La Paix Yezakuzwe",
    stats: [
      { label: "Years serving Rwanda", value: 6, suffix: "+" },
      { label: "Major projects delivered", value: 6 },
      { label: "Service lines", value: 3 },
      { label: "Client sectors", value: 5 },
    ],
  },
  services: [
    {
      key: "stationery",
      title: "Bank Stationery & Office Supplies",
      summary: "Everything an office runs on, delivered on time and to specification.",
      items: [
        "Envelopes",
        "Files and folders",
        "Office paper and notebooks",
        "Archiving boxes and document storage",
        "Printer consumables (toner, ink)",
      ],
    },
    {
      key: "branding",
      title: "Branding & Promotional Materials",
      summary: "Make your brand visible — from the boardroom to the event floor.",
      items: [
        "Logo branding",
        "Company profile design",
        "Banners and roll-ups",
        "Promotional and advertising materials",
        "Branded office items and corporate gifts",
        "Event branding",
      ],
    },
    {
      key: "it",
      title: "IT Equipment Supply & Maintenance",
      summary: "Hardware, networks and support that keep your teams productive.",
      items: [
        "Desktops and laptops",
        "Printers and scanners",
        "Networking equipment and accessories",
        "Computer repair and troubleshooting",
        "Printer maintenance",
        "Software installation, network configuration and IT support",
      ],
    },
  ],
  projects: [
    {
      title: "Office Supplies & Stationery",
      partner: "copedu",
      category: "stationery",
      summary:
        "Supplied office supplies and stationery supporting COPEDU's administrative and operational activities.",
      highlight: "Certificate of Good Completion issued",
    },
    {
      title: "Strategic Plan Printing",
      partner: "bdo",
      category: "branding",
      summary:
        "Professional printing of the ADEPR Church Visionary Goals 2050 and Strategic Plan 2024–2028.",
      highlight: "1,000 copies printed",
    },
    {
      title: "Maintenance Spare Parts",
      partner: "jica",
      category: "general",
      summary:
        "Supplied spare parts required for general maintenance operations at the Japan International Cooperation Agency Rwanda Office.",
    },
    {
      title: "Construction Materials Supply",
      partner: "apefe",
      category: "general",
      summary:
        "Supplied and installed construction materials under a framework contract supporting the Imanzi Business Institute project.",
      highlight: "Framework contract",
    },
    {
      title: "Personal Protective Equipment",
      partner: "reime",
      category: "general",
      summary:
        "Supply of PPE under a framework agreement, with reliable procurement and delivery based on purchase orders.",
      highlight: "Framework agreement",
    },
    {
      title: "Personal Protective Equipment",
      partner: "netis",
      category: "general",
      summary:
        "Delivered PPE and related materials according to client specifications and logistics requirements.",
    },
  ],
  partners: [
    { id: "copedu", name: "COPEDU Plc", file: "copedu.jpg" },
    { id: "bdo", name: "BDO East Africa", file: "bdo.jpg" },
    { id: "jica", name: "JICA Rwanda Office", file: "jica.jpg" },
    { id: "apefe", name: "APEFE / Rwanda Private Sector Federation", file: "apefe.jpg" },
    { id: "netis", name: "NETIS Rwanda Ltd", file: "netis.jpg" },
    { id: "reime", name: "REIME Rwanda Ltd", file: "reime.jpg" },
  ],
};
