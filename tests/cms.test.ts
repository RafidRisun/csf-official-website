import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type {
  ArraySchemaType,
  ObjectItemProps,
  ObjectSchemaType,
  SchemaType,
} from "sanity";
import { Schema } from "@sanity/schema";
import { validateDocument } from "@sanity/validation";
import { createClient } from "@sanity/client";
import { schemaTypes } from "../sanity/schemaTypes";
import defaults from "../sanity/content/defaults.json";
import {
  contentShapes,
  encodeContent,
  normalizeContent,
} from "../sanity/content/model";
import { resolveDocuments, resolveValue, safeUrl } from "../sanity/lib/resolve";
import { formatContent } from "../sanity/lib/format";
import { pickContent, sharedContent } from "../sanity/lib/pick";
import {
  partnerSectionPatch,
  upgradePartner,
} from "../sanity/content/partners";
import PartnerLogos from "../components/PartnerLogos";

const document = (key: string, content: Record<string, unknown>) => ({
  _id: `csf-${key}`,
  _type: `csf_${key}`,
  content,
});

test("partners expose editable names, logos and website links in Sanity", () => {
  const schema = Schema.compile({ name: "partners-test", types: schemaTypes });
  const partnerDocument = schema.get("csf_partners") as ObjectSchemaType;
  const content = partnerDocument.fields.find(
    (field) => field.name === "content",
  )!.type as ObjectSchemaType;
  const items = content.fields.find((field) => field.name === "items")!
    .type as ArraySchemaType;
  const member = items.of[0] as ObjectSchemaType;
  assert.equal(
    member.name,
    "cmsImage",
    "keep existing stored images compatible",
  );
  for (const name of ["name", "href", "upload", "url", "partnerVersion"])
    assert.ok(
      member.fields.some((field) => field.name === name),
      name,
    );
  assert.equal(
    member.fields.find((field) => field.name === "href")!.type.name,
    "url",
  );
  const partners = resolveDocuments([]).partners.items;
  assert.equal(partners.length, 22);
  for (const partner of partners) {
    assert.ok(partner.name);
    assert.match(partner.logo, /^\/images\/partners\//);
    assert.match(partner.href, /^https:\/\//);
  }
});

test("partner migration preserves image assets, keys and edits and is idempotent", () => {
  const original = {
    _key: "original-key",
    _type: "cmsImage",
    url: "/images/partners/1.png",
    name: "Edited name",
    href: "",
    upload: {
      asset: { _ref: "image-abc123-800x600-jpg" },
      hotspot: { x: 0.5, y: 0.5, width: 1, height: 1 },
    },
  };
  const upgraded = upgradePartner(original) as Record<string, unknown>;
  assert.deepEqual(upgraded, { ...original, partnerVersion: 1 });
  assert.deepEqual(upgradePartner(upgraded), upgraded);
  assert.equal((original as Record<string, unknown>).partnerVersion, undefined);
  // Old deployments only read these fields from cmsImage objects.
  assert.equal(upgraded._type, "cmsImage");
  assert.equal(upgraded.url, original.url);
  assert.deepEqual(upgraded.upload, original.upload);
});

test("rerunning the network migration never restores fields an editor cleared", () => {
  const copy = {
    title_Our_Partners: "Our Partners",
    text_Our_Partners_description: "Description",
  };
  assert.deepEqual(
    partnerSectionPatch({ content: {}, partnerSectionVersion: 1 }, copy),
    {},
  );
  assert.deepEqual(
    partnerSectionPatch(
      { content: { title_Our_Partners: "Edited title" } },
      copy,
    ),
    {
      "content.text_Our_Partners_description": "Description",
      partnerSectionVersion: 1,
    },
  );
});

test("partner grids link named logos, keep unlinked images and omit missing logos", () => {
  const html = renderToStaticMarkup(
    createElement(PartnerLogos, {
      fallbackLabel: "Partner organization {value0}",
      partners: [
        {
          name: "Partner one",
          logo: "/images/partners/1.png",
          href: "https://example.org/",
        },
        {
          name: "",
          logo: "/images/partners/2.png",
          href: "javascript:alert(1)",
        },
        { name: "Empty", logo: "", href: "https://example.org/" },
      ],
    }),
  );
  assert.equal((html.match(/<a\b/g) || []).length, 1);
  assert.equal((html.match(/<img\b/g) || []).length, 2);
  assert.match(html, /alt="Partner one"/);
  assert.match(html, /alt="Partner organization 2"/);
  assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  assert.doesNotMatch(html, /javascript:/);
});

test("marquee duplicates do not add keyboard stops or screen-reader announcements", () => {
  const html = renderToStaticMarkup(
    createElement(PartnerLogos, {
      fallbackLabel: "Partner organization {value0}",
      variant: "marquee",
      partners: [
        {
          name: "Partner one",
          logo: "/images/partners/1.png",
          href: "https://example.org/",
        },
      ],
    }),
  );
  assert.equal((html.match(/<a\b/g) || []).length, 2);
  assert.equal((html.match(/tabindex="-1"/g) || []).length, 1);
  assert.equal((html.match(/alt="Partner one"/g) || []).length, 1);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /hover:\[animation-play-state:paused\]/);
  assert.match(html, /group-has-\[:focus-visible\]\/partners:animate-none/);
  assert.match(html, /group-has-\[:focus-visible\]\/partners:flex-wrap/);
  assert.match(html, /group-has-\[:focus-visible\]\/partners:hidden/);
  assert.doesNotMatch(
    html,
    /focus-within:/,
    "mouse focus must not move or hide a clicked logo",
  );
});

test("legacy partners resolve by original image path, retaining uploaded logos and order", () => {
  const result = resolveDocuments([
    document("partners", {
      items: [
        {
          _type: "cmsImage",
          _key: "sydney",
          url: "/images/partners/2.png",
          upload: { asset: { _ref: "image-abc123-800x600-jpg" } },
        },
        { _type: "cmsImage", _key: "cpa", url: "/images/partners/1.png" },
        { _type: "cmsImage", _key: "unknown", url: "/images/custom.png" },
      ],
    }),
  ]);
  assert.equal(result.partners.items[0].name, "The University of Sydney");
  assert.equal(result.partners.items[0].href, "https://www.sydney.edu.au/");
  assert.match(result.partners.items[0].logo, /abc123-800x600.jpg/);
  assert.equal(result.partners.items[1].href, "https://cerebralpalsy.org.au/");
  assert.deepEqual(result.partners.items[2], {
    name: "",
    href: "",
    logo: "/images/custom.png",
  });
});

test("modern partner edits, cleared fields and empty lists stay authoritative", () => {
  const result = resolveDocuments([
    document("partners", {
      items: [
        { _type: "cmsImage", partnerVersion: 1, url: "/images/partners/1.png" },
        {
          _type: "cmsImage",
          partnerVersion: 1,
          name: "New partner",
          href: "https://example.org/",
          upload: { asset: { _ref: "image-abc123-800x600-jpg" } },
        },
        {
          _type: "cmsImage",
          partnerVersion: 1,
          name: "Unsafe",
          href: "javascript:alert(1)",
          url: "/images/custom.png",
        },
        {
          _type: "cmsImage",
          partnerVersion: 1,
          name: "No logo",
          href: "//example.org",
        },
      ],
    }),
  ]);
  assert.deepEqual(result.partners.items[0], {
    name: "",
    href: "",
    logo: "/images/partners/1.png",
  });
  assert.equal(result.partners.items[1].name, "New partner");
  assert.equal(result.partners.items[1].href, "https://example.org/");
  assert.match(result.partners.items[1].logo, /abc123-800x600.jpg/);
  assert.equal(result.partners.items[2].href, "");
  assert.deepEqual(result.partners.items[3], {
    name: "No logo",
    href: "",
    logo: "",
  });
  assert.deepEqual(
    resolveDocuments([document("partners", { items: [] })]).partners.items,
    [],
  );
});

function bodySchemas() {
  const schema = Schema.compile({
    name: "body-editor-test",
    types: schemaTypes,
  });
  const bodies: { path: string; type: ArraySchemaType }[] = [];
  function visit(type: SchemaType, path: string) {
    if (["cmsImage", "cmsFile", "image", "file"].includes(type.name)) return;
    if ("fields" in type)
      for (const field of type.fields) {
        const fieldPath = `${path}.${field.name}`;
        if (field.name === "body" && field.type.jsonType === "array")
          bodies.push({ path: fieldPath, type: field.type as ArraySchemaType });
        visit(field.type, fieldPath);
      }
    if ("of" in type) for (const member of type.of) visit(member, `${path}[]`);
  }
  for (const type of schemaTypes) visit(schema.get(type.name)!, type.name);
  return bodies;
}

test("every Body renders editable fields inline, even when its items are closed", () => {
  const bodies = bodySchemas();
  assert.equal(
    bodies.length,
    6,
    "all six article/program collections must be covered",
  );
  for (const { path, type } of bodies) {
    assert.equal(type.options?.collapseItemsAfter, false, path);
    const Item = type.of[0].components?.item as ComponentType<ObjectItemProps>;
    assert.equal(typeof Item, "function", path);
    const props = {
      index: 0,
      value: { _key: "paragraph-1", _type: "entry", type: "paragraph" },
      open: false,
      readOnly: false,
      inputProps: { onPathFocus() {} },
      children: createElement("textarea", {
        name: "content",
        defaultValue: "Existing editable paragraph",
      }),
      renderDefault: (item: ObjectItemProps) =>
        createElement(
          "header",
          null,
          item.open
            ? createElement("dialog", { open: true }, item.children)
            : null,
        ),
    } as unknown as ObjectItemProps;
    for (const open of [false, true]) {
      const html = renderToStaticMarkup(
        createElement(Item, { ...props, open }),
      );
      assert.equal((html.match(/<textarea/g) || []).length, 1, path);
      assert.match(html, /Existing editable paragraph/, path);
      assert.doesNotMatch(html, /<dialog/, path);
    }
  }
});

test("Body previews use block types and relevant content instead of empty titles", () => {
  for (const { path, type } of bodySchemas()) {
    const prepare = type.of[0].preview?.prepare;
    assert.ok(prepare, path);
    assert.deepEqual(
      prepare({ type: "paragraph", title: "", content: "Existing paragraph" }),
      { title: "Paragraph", subtitle: "Existing paragraph" },
      path,
    );
    assert.deepEqual(
      prepare({
        type: "quote",
        quoteText: "A child's voice",
        content: "Old text",
      }),
      { title: "Quote", subtitle: "A child's voice" },
      path,
    );
    assert.equal(prepare({ type: "image" }).title, "Image", path);
    assert.equal(prepare({}).title, "Paragraph", path);
  }
});

test("Body image and list fields are only shown for their matching block types", () => {
  for (const { path, type } of bodySchemas()) {
    const member = type.of[0] as ObjectSchemaType;
    assert.ok("fields" in member, path);
    for (const [name, matchingType] of [
      ["src", "image"],
      ["items", "list"],
    ]) {
      const blockField = member.fields.find(
        (candidate) => candidate.name === name,
      )!;
      assert.equal(
        typeof blockField.type.hidden,
        "function",
        `${path}.${name}`,
      );
      const hidden = blockField.type.hidden as (context: {
        parent: { type: string };
      }) => boolean;
      assert.equal(
        hidden({ parent: { type: "paragraph" } }),
        true,
        `${path}.${name}`,
      );
      assert.equal(
        hidden({ parent: { type: matchingType } }),
        false,
        `${path}.${name}`,
      );
    }
  }
});

test("all initial content can be published with native Sanity field validation", async () => {
  const schema = Schema.compile({ name: "cms-test", types: schemaTypes });
  const client = createClient({
    projectId: "ye4vm28j",
    dataset: "production",
    apiVersion: "2025-02-19",
    useCdn: false,
  });
  const failures: string[] = [];
  for (const [key, content] of Object.entries(defaults)) {
    const { markers } = await validateDocument({
      schema,
      document: {
        _id: `csf-${key}`,
        _type: `csf_${key}`,
        _createdAt: "2026-10-03T00:00:00Z",
        _updatedAt: "2026-10-03T00:00:00Z",
        _rev: "initial-import-test",
        content: encodeContent(content, contentShapes[key]),
      },
      client,
      getDocumentExists: async () => true,
    });
    failures.push(
      ...markers
        .filter((marker) => marker.level === "error")
        .map((marker) => `${key}: ${marker.message}`),
    );
  }
  assert.deepEqual(failures, []);
});

test("initial import round-trips page copy, collections, nested rows and asset URLs", () => {
  for (const [key, value] of Object.entries(defaults)) {
    const encoded = encodeContent(value, contentShapes[key]);
    assert.deepEqual(
      normalizeContent(resolveValue(encoded), contentShapes[key]),
      normalizeContent(value, contentShapes[key]),
      key,
    );
  }
});

test("CMS fields override copy; explicit empty arrays and strings stay empty", () => {
  const result = resolveDocuments([
    document("app_page", { text_About_Us: "A new heading" }),
    document("services", { items: [] }),
    document("seo", { description: "" }),
  ]);
  assert.equal(result.app_page.text_About_Us, "A new heading");
  assert.deepEqual(result.services.items, []);
  assert.equal(result.seo.description, "");
  assert.equal(result.seo.title, "");
});

test("added entries have safe empty fields and support new detail IDs", () => {
  const result = resolveDocuments([
    document("services", {
      items: [
        {
          id: 99,
          title: "New service",
          body: [{ type: "paragraph", content: "New copy" }],
        },
      ],
    }),
  ]);
  assert.equal(
    result.services.items.find((item) => String(item.id) === "99")?.body[0]
      .content,
    "New copy",
  );
  assert.equal(result.services.items[0].description, "");
});

test("only published singleton IDs are applied", () => {
  const result = resolveDocuments([
    { ...document("seo", { title: "Draft" }), _id: "drafts.csf-seo" },
    document("unknown", { title: "Unknown" }),
  ]);
  assert.equal(result.seo.title, defaults.seo.title);
});

test("uploaded image and PDF references resolve to the correct CDN project", () => {
  assert.match(
    String(
      resolveValue({
        _type: "cmsImage",
        upload: { asset: { _ref: "image-abc123-800x600-jpg" } },
      }),
    ),
    /^https:\/\/cdn.sanity.io\/images\/ye4vm28j\/production\/abc123-800x600.jpg/,
  );
  assert.equal(
    resolveValue({
      _type: "cmsFile",
      upload: { asset: { _ref: "file-abc123-pdf" } },
    }),
    "https://cdn.sanity.io/files/ye4vm28j/production/abc123.pdf",
  );
  assert.equal(safeUrl("javascript:alert(1)"), "");
  assert.equal(safeUrl("//evil.example"), "");
});

test("the imported Media library contains only the existing gallery images", () => {
  const media = defaults.resourceLibrary.categories.find(
    (category) => category.slug.toLowerCase() === "media",
  );
  assert.equal(media?.resources.length, 16);
  assert.ok(
    media?.resources.every((resource) =>
      resource.href.startsWith("/images/gallery/"),
    ),
  );
});

test("editable templates substitute variables without evaluating HTML", () => {
  assert.equal(
    formatContent("Open {value0}", { value0: "Annual report" }),
    "Open Annual report",
  );
  assert.equal(formatContent("{unknown}", {}), "{unknown}");
});

test("page payloads exclude unrelated collections while retaining shared labels", () => {
  const content = resolveDocuments([]);
  const shared = sharedContent(content);
  assert.ok(shared.components_Navbar);
  assert.equal(shared.partners, undefined);
  assert.equal(shared.services, undefined);
  const scoped = pickContent(content, ["resourceLibrary"]);
  assert.ok(scoped.resourceLibrary);
  assert.equal(scoped.partners, undefined);
  assert.equal(scoped.services, undefined);
});

test("front-end JSX copy comes from CMS instead of new hardcoded text", () => {
  const files = (dir: string): string[] =>
    fs
      .readdirSync(dir, { withFileTypes: true })
      .flatMap((entry) =>
        entry.isDirectory()
          ? files(path.join(dir, entry.name))
          : [path.join(dir, entry.name)],
      );
  const failures: string[] = [];
  for (const file of [...files("app"), ...files("components")].filter(
    (file) => file.endsWith(".tsx") && !file.includes("studio"),
  )) {
    const source = ts.createSourceFile(
      file,
      fs.readFileSync(file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    function visit(node: ts.Node) {
      if (ts.isJsxText(node) && /[A-Za-z]/.test(node.text))
        failures.push(`${file}: ${node.text.trim().slice(0, 80)}`);
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  assert.deepEqual(failures, []);
});
