export type ResourceFormat = "PDF" | "Image" | "Video";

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
