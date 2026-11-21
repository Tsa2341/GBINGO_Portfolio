export type ServiceCategory = "stationery" | "branding" | "it" | "general";

export type Stat = { label: string; value: number; suffix?: string };

export type Settings = {
  companyName: string;
  tagline: string;
  intro: string;
  mission: string;
  vision: string;
  values: string[];
  advantages: string[];
  clients: string[];
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  registration: string;
  founded: string;
  director: string;
  stats: Stat[];
};

export type Service = {
  key: ServiceCategory;
  title: string;
  summary: string;
  items: string[];
};

export type Partner = { name: string; logo: string; website?: string };

export type Project = {
  title: string;
  client: string;
  category: ServiceCategory;
  summary: string;
  highlight?: string;
  logo?: string;
};

export type SiteContent = {
  settings: Settings;
  services: Service[];
  projects: Project[];
  partners: Partner[];
};
