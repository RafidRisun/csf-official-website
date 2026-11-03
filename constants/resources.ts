export type ResourceFormat = "PDF" | "Image" | "Video" | "Link";

export type ResourceItem = {
  title: string;
  description: string;
  href: string;
  thumbnail?: string;
  format: ResourceFormat;
  year: string;
};

export type ResourceCollection = {
  name: string;
  slug: string;
  resources: ResourceItem[];
};
