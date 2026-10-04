import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { ArraySchemaType, ObjectItemProps, ObjectSchemaType, SchemaType } from "sanity";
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

const document = (key: string, content: Record<string, unknown>) => ({
  _id: `csf-${key}`,
  _type: `csf_${key}`,
  content,
});

function bodySchemas() {
  const schema = Schema.compile({ name: "body-editor-test", types: schemaTypes });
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
    if ("of" in type)
      for (const member of type.of) visit(member, `${path}[]`);
  }
  for (const type of schemaTypes) visit(schema.get(type.name)!, type.name);
  return bodies;
}

test("every Body renders editable fields inline, even when its items are closed", () => {
  const bodies = bodySchemas();
  assert.equal(bodies.length, 6, "all six article/program collections must be covered");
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
        createElement("header", null,
          item.open ? createElement("dialog", { open: true }, item.children) : null,
        ),
    } as unknown as ObjectItemProps;
    for (const open of [false, true]) {
      const html = renderToStaticMarkup(createElement(Item, { ...props, open }));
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
      prepare({ type: "quote", quoteText: "A child's voice", content: "Old text" }),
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
    for (const [name, matchingType] of [["src", "image"], ["items", "list"]]) {
      const blockField = member.fields.find((candidate) => candidate.name === name)!;
      assert.equal(typeof blockField.type.hidden, "function", `${path}.${name}`);
      const hidden = blockField.type.hidden as (context: { parent: { type: string } }) => boolean;
      assert.equal(hidden({ parent: { type: "paragraph" } }), true, `${path}.${name}`);
      assert.equal(hidden({ parent: { type: matchingType } }), false, `${path}.${name}`);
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
