export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/$/, "");

export const siteName = "G.BINGO Ltd";

export const defaultTitle = "G.BINGO Ltd — Office Supplies, Branding & IT Solutions in Rwanda";

export const defaultDescription =
  "G.BINGO Limited supplies bank stationery, branding and promotional materials, and IT equipment and support to banks, government, NGOs and businesses across Rwanda.";

export const openGraphBase = {
  type: "website" as const,
  url: "/",
  siteName,
  title: defaultTitle,
  description: defaultDescription,
  locale: "en_RW",
};

export const twitterBase = {
  card: "summary_large_image" as const,
  title: defaultTitle,
  description: defaultDescription,
};

export const keywords = [
  "office supplies Rwanda",
  "bank stationery Kigali",
  "branding and promotional materials Rwanda",
  "corporate gifts Kigali",
  "IT equipment supplier Rwanda",
  "printer maintenance Kigali",
  "G.BINGO",
];
