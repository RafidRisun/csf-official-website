import defaults from "../content/defaults.json";
import { dataset, projectId } from "./config";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { CmsDocument, SiteContent } from "./types";
import { contentShapes, normalizeContent } from "../content/model";
import { upgradePartner } from "../content/partners";
import { partnerWebsite } from "./partner-website";

const builder = createImageUrlBuilder({ projectId, dataset });
// A period in a Sanity ID creates a private path even in a public dataset.
export const contentIds = Object.keys(defaults).map((key) => `csf-${key}`);

export function safeUrl(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("#") || /^(https?:|mailto:|tel:)/i.test(trimmed))
    return trimmed;
  return "";
}

export function resolveValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(resolveValue);
  if (!value || typeof value !== "object") return value;
  const object = value as Record<string, unknown>;
  if (object._type === "cmsImage") {
    if (object.partnerVersion === 1) {
      return {
        name: typeof object.name === "string" ? object.name : "",
        href: partnerWebsite(object.href),
        logo: resolveValue({ ...object, partnerVersion: undefined }),
      };
    }
    const image = object.upload as { asset?: { _ref?: string } } | undefined;
    if (image?.asset?._ref) {
      try {
        if (image.asset._ref.endsWith("-svg"))
          return builder.image(image).url();
        return builder.image(image).width(2400).fit("max").auto("format").url();
      } catch {
        return "";
      }
    }
    return safeUrl(String(object.url || ""));
  }
  if (object._type === "cmsFile") {
    const file = object.upload as { asset?: { _ref?: string } } | undefined;
    const ref = file?.asset?._ref;
    const match = ref?.match(/^file-([a-zA-Z0-9]+)-([a-zA-Z0-9]+)$/);
    if (match)
      return `https://cdn.sanity.io/files/${projectId}/${dataset}/${match[1]}.${match[2]}`;
    return safeUrl(String(object.url || ""));
  }
  if (object._type === "cmsArrayValue") return resolveValue(object.value);
  return Object.fromEntries(
    Object.entries(object)
      .filter(([key]) => !key.startsWith("_"))
      .map(([key, item]) => [key, resolveValue(item)]),
  );
}

export function resolveDocuments(documents: CmsDocument[]): SiteContent {
  const result = structuredClone(defaults) as Record<string, unknown>;
  for (const document of documents) {
    if (!document._id.startsWith("csf-")) continue;
    const key = document._id.slice(4);
    if (!(key in result)) continue;
    // A published document is authoritative. Studio unsets fields when cleared;
    // filling them from old copy would silently resurrect deleted content.
    const content =
      key === "partners" && Array.isArray(document.content.items)
        ? {
            ...document.content,
            items: document.content.items.map(upgradePartner),
          }
        : document.content;
    result[key] = normalizeContent(resolveValue(content), contentShapes[key]);
  }
  return result as SiteContent;
}
