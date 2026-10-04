import type defaults from "../content/defaults.json";

export type Opening = {
  id: number;
  slug: string;
  title: string;
  location: string;
  type: string;
  department: string;
  commitment: string;
  duration: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
};

export type SiteContent = Omit<typeof defaults, "openingData"> & {
  openingData: { items: Opening[] };
};

export type CmsDocument = {
  _id: string;
  _type: string;
  content: Record<string, unknown>;
};
