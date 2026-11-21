import type { SiteContent } from "./types";

export const fallbackContent: SiteContent = {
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
      client: "COPEDU Plc",
      category: "stationery",
      summary:
        "Supplied office supplies and stationery supporting COPEDU's administrative and operational activities.",
      highlight: "Certificate of Good Completion issued",
      logo: "/logos/copedu.jpg",
    },
    {
      title: "Strategic Plan Printing",
      client: "BDO East Africa",
      category: "branding",
      summary:
        "Professional printing of the ADEPR Church Visionary Goals 2050 and Strategic Plan 2024–2028.",
      highlight: "1,000 copies printed",
      logo: "/logos/bdo.jpg",
    },
    {
      title: "Maintenance Spare Parts",
      client: "JICA Rwanda Office",
      category: "general",
      summary:
        "Supplied spare parts required for general maintenance operations at the Japan International Cooperation Agency Rwanda Office.",
      logo: "/logos/jica.jpg",
    },
    {
      title: "Construction Materials Supply",
      client: "APEFE / Rwanda Private Sector Federation",
      category: "general",
      summary:
        "Supplied and installed construction materials under a framework contract supporting the Imanzi Business Institute project.",
      highlight: "Framework contract",
      logo: "/logos/apefe.jpg",
    },
    {
      title: "Personal Protective Equipment",
      client: "REIME Rwanda Ltd",
      category: "general",
      summary:
        "Supply of PPE under a framework agreement, with reliable procurement and delivery based on purchase orders.",
      highlight: "Framework agreement",
      logo: "/logos/reime.jpg",
    },
    {
      title: "Personal Protective Equipment",
      client: "NETIS Rwanda Ltd",
      category: "general",
      summary:
        "Delivered PPE and related materials according to client specifications and logistics requirements.",
      logo: "/logos/netis.jpg",
    },
  ],
  partners: [
    { name: "COPEDU Plc", logo: "/logos/copedu.jpg" },
    { name: "BDO East Africa", logo: "/logos/bdo.jpg" },
    { name: "JICA", logo: "/logos/jica.jpg" },
    { name: "APEFE", logo: "/logos/apefe.jpg" },
    { name: "NETIS", logo: "/logos/netis.jpg" },
    { name: "Reime", logo: "/logos/reime.jpg" },
  ],
};
