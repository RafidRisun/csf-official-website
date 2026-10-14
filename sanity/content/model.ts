import defaults from "./defaults.json";

export type Shape = {
  kind: "string" | "number" | "boolean" | "image" | "file" | "object" | "array";
  fields?: Record<string, Shape>;
  item?: Shape;
};

export const bodyExample = {
  type: "paragraph",
  level: 2,
  content: "",
  title: "",
  variant: "info",
  format: "bullet",
  items: [""],
  quoteText: "",
  author: "",
  src: "/images/example.jpg",
  alt: "",
  caption: "",
  url: "",
};
const openingExample = {
  id: 1,
  slug: "",
  title: "",
  location: "",
  type: "",
  department: "",
  commitment: "",
  duration: "",
  overview: "",
  responsibilities: [""],
  requirements: [""],
  benefits: [""],
};

export function inferShape(values: unknown[], name = ""): Shape {
  const present = values.filter((v) => v !== undefined && v !== null);
  const first = present[0];
  if (name === "body")
    return { kind: "array", item: inferShape([bodyExample], "bodyBlock") };
  if (Array.isArray(first)) {
    const entries = present.flatMap((v) => (Array.isArray(v) ? v : []));
    return {
      kind: "array",
      item: inferShape(
        entries.length ? entries : [""],
        name === "items" ? "item" : name,
      ),
    };
  }
  if (typeof first === "object") {
    const keys = [...new Set(present.flatMap((v) => Object.keys(v as object)))];
    return {
      kind: "object",
      fields: Object.fromEntries(
        keys.map((key) => [
          key,
          inferShape(
            present.map((v) => (v as Record<string, unknown>)[key]),
            key,
          ),
        ]),
      ),
    };
  }
  if (typeof first === "number") return { kind: "number" };
  if (typeof first === "boolean") return { kind: "boolean" };
  if (
    name === "thumbnail" ||
    present.some(
      (v) =>
        typeof v === "string" &&
        /\.(png|jpe?g|webp|gif|avif|svg)(\?.*)?$/i.test(v) &&
        /^(\/|https?:)/.test(v),
    )
  )
    return { kind: "image" };
  if (
    present.some(
      (v) =>
        typeof v === "string" &&
        /\.(pdf|mp4|webm|mov)(\?.*)?$/i.test(v) &&
        /^(\/|https?:)/.test(v),
    )
  )
    return { kind: "file" };
  return { kind: "string" };
}

export const contentShapes: Record<string, Shape> = Object.fromEntries(
  Object.entries(defaults).map(([key, value]) => [
    key,
    inferShape([key === "openingData" ? { items: [openingExample] } : value]),
  ]),
);

// The file link can be an uploaded PDF/video/image, independent of the thumbnail.
const resourceShape =
  contentShapes.resourceLibrary.fields!.categories.item!.fields!.resources
    .item!;
resourceShape.fields!.href = { kind: "file" };

export function emptyValue(shape: Shape): unknown {
  switch (shape.kind) {
    case "array":
      return [];
    case "object":
      return Object.fromEntries(
        Object.entries(shape.fields || {}).map(([key, field]) => [
          key,
          emptyValue(field),
        ]),
      );
    case "number":
      return 0;
    case "boolean":
      return false;
    default:
      return "";
  }
}

export function encodeContent(
  value: unknown,
  shape: Shape,
  key = "root",
): unknown {
  if (shape === contentShapes.partners.fields!.items.item) {
    const partner = value as { name: string; logo: string; href: string };
    return {
      _type: "cmsImage",
      partnerVersion: 1,
      name: partner.name,
      href: partner.href,
      url: partner.logo,
    };
  }
  if (shape.kind === "image" || shape.kind === "file")
    return {
      _type: shape.kind === "image" ? "cmsImage" : "cmsFile",
      url: value || "",
    };
  if (shape.kind === "object")
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([field, v]) => [
        field,
        encodeContent(v, shape.fields![field], `${key}_${field}`),
      ]),
    );
  if (shape.kind === "array")
    return (value as unknown[]).map((v, index) => {
      const encoded = encodeContent(v, shape.item!, `${key}_${index}`);
      const _key = `item${index}`;
      if (shape.item!.kind === "array")
        return { _type: "cmsArrayValue", _key, value: encoded };
      if (encoded && typeof encoded === "object")
        return { _type: "entry", ...encoded, _key };
      return encoded;
    });
  return value;
}

/** New array entries receive empty, well-typed fields, never another item's copy. */
export function normalizeContent(value: unknown, shape: Shape): unknown {
  if (value === undefined || value === null) return emptyValue(shape);
  if (shape.kind === "array")
    return Array.isArray(value)
      ? value.map((item) => normalizeContent(item, shape.item!))
      : [];
  if (shape.kind === "object")
    return Object.fromEntries(
      Object.entries(shape.fields || {}).map(([key, field]) => [
        key,
        normalizeContent((value as Record<string, unknown>)[key], field),
      ]),
    );
  return value;
}
