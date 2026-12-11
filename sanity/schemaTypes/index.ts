import { defineType, type FieldDefinition, type Rule } from "sanity";
import defaults from "../content/defaults.json";
import titles from "../content/titles.json";
import { contentShapes, encodeContent, type Shape } from "../content/model";
import { InlineBodyItem } from "../components/InlineBodyItem";
import { contactSubmission } from "./contactSubmission";
import { getYouTubeVideoId } from "../../lib/youtube";

function label(name: string) {
  return (
    name
      .replace(
        /^(text|title|template|aria_label|placeholder|src|href|imageUrl)_/,
        "",
      )
      .replaceAll("_", " ")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .trim() || "Text"
  );
}
const urlRule = (rule: Rule) =>
  rule.custom(
    (value: unknown) =>
      !value ||
      (typeof value === "string" &&
        (/^(https?:\/\/|mailto:|tel:|#)/i.test(value) ||
          (value.startsWith("/") && !value.startsWith("//")))) ||
      "Use a site path, https:// URL, mailto: or tel: link.",
  );
const assetTypes = [
  defineType({
    name: "cmsImage",
    title: "Image",
    type: "object",
    fields: [
      // Keep the original image type for deployments that predate partner links.
      // Partner metadata is editable only within the Partners document.
      {
        name: "name",
        title: "Partner name / logo alt text",
        type: "string",
        hidden: ({ document }) => document?._type !== "csf_partners",
      },
      {
        name: "href",
        title: "Website URL",
        type: "url",
        description:
          "Opens in a new tab. Leave blank to show the logo without a link.",
        hidden: ({ document }) => document?._type !== "csf_partners",
        validation: (rule: Rule) => rule.uri({ scheme: ["http", "https"] }),
      },
      { name: "partnerVersion", type: "number", hidden: true, readOnly: true },
      {
        name: "upload",
        title: "Upload / select image",
        type: "image",
        options: { hotspot: true },
      },
      {
        name: "url",
        title: "Existing local image URL",
        type: "string",
        description:
          "Used only when no uploaded image is selected. Use a local /images/ path or a Sanity CDN image URL.",
        validation: (rule: Rule) =>
          rule.custom(
            (value: unknown) =>
              !value ||
              (typeof value === "string" &&
                ((value.startsWith("/") && !value.startsWith("//")) ||
                  value.startsWith("https://cdn.sanity.io/images/"))) ||
              "Use a local path or upload the image to Sanity.",
          ),
      },
    ],
    preview: {
      select: { media: "upload", subtitle: "url" },
      prepare: ({ media, subtitle }) => ({ title: "Image", subtitle, media }),
    },
  }),
  defineType({
    name: "cmsFile",
    title: "File",
    type: "object",
    fields: [
      { name: "upload", title: "Upload / select file", type: "file" },
      {
        name: "url",
        title: "File or external URL",
        type: "string",
        description:
          "Paste the publication or file link here. Used when no uploaded file is selected.",
        validation: urlRule,
      },
    ],
    preview: {
      select: { subtitle: "url" },
      prepare: ({ subtitle }) => ({ title: "File", subtitle }),
    },
  }),
];

const partnerItems: FieldDefinition = {
  name: "items",
  title: "Partners",
  type: "array",
  description:
    "Shared by Home, Who We Are and Our Network. Drag to reorder partners.",
  of: [
    {
      title: "Partner",
      type: "cmsImage",
      initialValue: { partnerVersion: 1 },
      preview: {
        select: { title: "name", subtitle: "href", media: "upload" },
        prepare: ({ title, subtitle, media }) => ({
          title: title || "New partner",
          subtitle,
          media,
        }),
      },
    },
  ],
};

function objectPreview(fields: Record<string, Shape>) {
  const title = [
    "title",
    "name",
    "label",
    "description",
    "period",
    "content",
    "quoteText",
    "alt",
    "type",
  ].find((key) => fields[key]);
  return title
    ? {
        select: { title },
        prepare: ({ title: value }: { title?: string }) => ({
          title: value || "New item",
        }),
      }
    : undefined;
}

const bodyFields: Record<string, string[]> = {
  content: ["heading", "paragraph", "callout"],
  level: ["heading"],
  title: ["callout", "video"],
  variant: ["callout"],
  items: ["list"],
  format: ["list"],
  quoteText: ["quote"],
  author: ["quote"],
  src: ["image"],
  alt: ["image"],
  caption: ["image", "video"],
  url: ["video"],
};

const bodyPreview = {
  select: {
    type: "type",
    content: "content",
    title: "title",
    quoteText: "quoteText",
    alt: "alt",
    caption: "caption",
    url: "url",
    items: "items",
  },
  prepare: (value: Record<string, unknown>) => {
    const type = typeof value.type === "string" ? value.type : "paragraph";
    const summaries: Record<string, unknown> = {
      paragraph: value.content,
      heading: value.content,
      callout: value.title || value.content,
      list: Array.isArray(value.items) ? value.items.join("; ") : undefined,
      quote: value.quoteText,
      image: value.alt || value.caption,
      video: value.title || value.url,
    };
    const summary = summaries[type];
    return {
      title: type.charAt(0).toUpperCase() + type.slice(1),
      subtitle: typeof summary === "string" ? summary : undefined,
    };
  },
};

function field(name: string, shape: Shape, parent = ""): FieldDefinition {
  if (name === "youtubeUrl")
    return {
      name,
      title: "YouTube video URL",
      type: "url",
      description: "Paste the link to the individual YouTube video.",
      validation: (rule: Rule) =>
        rule.required().custom(
          (value) => !!getYouTubeVideoId(value) || "Enter a valid YouTube video URL.",
        ),
    };

  const base = {
    name,
    title: label(name),
    ...(parent === "resources" && ["thumbnail", "description"].includes(name)
      ? {
          hidden: ({ parent: resource }: { parent?: { format?: string } }) =>
            resource?.format === "Link",
        }
      : {}),
    ...(parent === "body" && bodyFields[name]
      ? {
          hidden: ({ parent: block }: { parent?: { type?: string } }) =>
            !bodyFields[name].includes(block?.type || "paragraph"),
        }
      : {}),
  };
  if (shape.kind === "image" || shape.kind === "file")
    return { ...base, type: shape.kind === "image" ? "cmsImage" : "cmsFile" };
  if (shape.kind === "array") {
    const item = shape.item!;
    const member =
      item.kind === "object"
        ? {
            type: "object",
            name: "entry",
            title:
              parent === "body" || name === "body" ? "Content block" : "Item",
            fields: Object.entries(item.fields!).map(([key, value]) =>
              field(key, value, name),
            ),
            ...(name === "body"
              ? {
                  components: { item: InlineBodyItem },
                  options: { collapsible: false, collapsed: false },
                }
              : {}),
            preview:
              name === "body" ? bodyPreview : objectPreview(item.fields!),
            initialValue:
              name === "body"
                ? {
                    type: "paragraph",
                    level: 2,
                    variant: "info",
                    format: "bullet",
                  }
                : undefined,
          }
        : item.kind === "array"
          ? {
              type: "object",
              name: "cmsArrayValue",
              title: "Row",
              fields: [field("value", item)],
            }
          : {
              type:
                item.kind === "image"
                  ? "cmsImage"
                  : item.kind === "file"
                    ? "cmsFile"
                    : item.kind,
            };
    return {
      ...base,
      type: "array",
      of: [member],
      ...(name === "body" ? { options: { collapseItemsAfter: false } } : {}),
      validation: (rule: Rule) =>
        rule.custom((items: unknown) => {
          if (!Array.isArray(items)) return true;
          const identifiers = items.flatMap((item) =>
            item && typeof item === "object" && ("id" in item || "slug" in item)
              ? [String(item.id ?? item.slug)]
              : [],
          );
          return (
            new Set(identifiers).size === identifiers.length ||
            "Each item needs a unique ID / slug."
          );
        }),
    } as FieldDefinition;
  }
  if (shape.kind === "object")
    return {
      ...base,
      type: "object",
      fields: Object.entries(shape.fields!).map(([key, value]) =>
        field(key, value, name),
      ),
    };
  const options =
    parent === "body" && name === "type"
      ? ["heading", "paragraph", "callout", "list", "quote", "image", "video"]
      : parent === "body" && name === "variant"
        ? ["info", "warning", "success"]
        : parent === "body" && name === "format"
          ? ["bullet", "numbered"]
          : name === "format"
            ? ["PDF", "Image", "Video", "Link"]
            : undefined;
  const isLink = /href|Url$|url$/.test(name);
  const isShort =
    isLink ||
    /^(id|slug|type|iconName|icon|place|format|variant|name|label|year|date|publishedAt|period|author|category|duration)$/.test(
      name,
    ) ||
    options;
  return {
    ...base,
    type: shape.kind === "string" && !isShort ? "text" : shape.kind,
    ...(shape.kind === "string" && !isShort ? { rows: 3 } : {}),
    ...(options ? { options: { list: options } } : {}),
    description: name.startsWith("template_")
      ? "Keep placeholders such as {value0}; these are filled by the website."
      : parent === "resources" && name === "year"
        ? "Publication year, e.g. 2023. Leave blank when the source does not list a year."
        : name === "id"
          ? shape.kind === "number"
            ? "Unique positive number. This is used in the page URL; keep existing IDs unchanged."
            : "Unique identifier. Keep existing IDs unchanged."
          : undefined,
    validation:
      name === "id"
        ? (rule: Rule) =>
            shape.kind === "number"
              ? rule.required().integer().min(1)
              : rule.required()
        : name === "level" && parent === "body"
          ? (rule: Rule) => rule.integer().min(1).max(6)
          : name === "type" && parent === "body"
            ? (rule: Rule) => rule.required()
            : name === "slug"
              ? (rule: Rule) =>
                  rule
                    .required()
                    .regex(/^[a-zA-Z0-9_-]+$/, { name: "URL-safe identifier" })
              : isLink
                ? urlRule
                : undefined,
  } as FieldDefinition;
}

export const schemaTypes = [
  contactSubmission,
  ...assetTypes,
  ...Object.entries(contentShapes).map(([key, shape]) =>
    defineType({
      name: `csf_${key}`,
      title: (titles as Record<string, string>)[key] || label(key),
      type: "document",
      fields: [
        {
          name: "content",
          title: "Content",
          type: "object",
          fields:
            key === "partners"
              ? [partnerItems]
              : Object.entries(shape.fields!).map(([name, value]) =>
                  field(name, value),
                ),
        },
        ...(key === "app_who_we_are_our_network_page"
          ? [
              {
                name: "partnerSectionVersion",
                type: "number",
                hidden: true,
                readOnly: true,
              },
            ]
          : []),
      ],
      initialValue: {
        content: encodeContent(defaults[key as keyof typeof defaults], shape),
        ...(key === "app_who_we_are_our_network_page"
          ? { partnerSectionVersion: 1 }
          : {}),
      },
      preview: {
        prepare: () => ({
          title: (titles as Record<string, string>)[key] || label(key),
        }),
      },
    }),
  ),
];
