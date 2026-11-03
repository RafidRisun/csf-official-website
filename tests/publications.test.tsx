import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Schema } from "@sanity/schema";
import type {
  ArraySchemaType,
  ObjectSchemaType,
  StringSchemaType,
} from "sanity";
import type { ResourceItem } from "../constants/resources";
import defaults from "../sanity/content/defaults.json";
import { contentShapes, encodeContent } from "../sanity/content/model";
import { resolveDocuments } from "../sanity/lib/resolve";
import { schemaTypes } from "../sanity/schemaTypes";
import { appendPublicationsCategory } from "../sanity/content/publications";
import PublicationLinks from "../components/resources/PublicationLinks";
import ResourceLibraryBrowser from "../components/resources/ResourceLibraryBrowser";
import { ContentProvider } from "../sanity/lib/provider";
import type { ResourceCollection } from "../constants/resources";

function publication(
  title: string,
  year: string,
  href = "https://example.org/paper",
): ResourceItem {
  return { title, year, href, description: "", format: "Link" };
}

test("publications render as links grouped by descending year with undated reports last", () => {
  const html = renderToStaticMarkup(
    createElement(PublicationLinks, {
      idPrefix: "test",
      undatedLabel: "Research Reports",
      resources: [
        publication("Older paper", "2007"),
        publication("Undated report", ""),
        publication("First recent paper", "2023"),
        publication("Second recent paper", "2023"),
      ],
    }),
  );
  assert.deepEqual(
    [...html.matchAll(/<h3\b[^>]*>([^<]+)<\/h3>/g)].map((match) => match[1]),
    ["2023", "2007", "Research Reports"],
  );
  assert.equal((html.match(/<a\b/g) || []).length, 4);
  assert.ok(
    html.indexOf("First recent paper") < html.indexOf("Second recent paper"),
  );
  assert.ok(html.indexOf("Second recent paper") < html.indexOf("Older paper"));
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.doesNotMatch(html, /<img\b|<svg\b|aspect-\[/);
});

test("publication labels are escaped and unsafe or empty links are omitted", () => {
  const html = renderToStaticMarkup(
    createElement(PublicationLinks, {
      idPrefix: "test",
      undatedLabel: "Research Reports",
      resources: [
        publication(
          "<script>alert(1)</script>",
          "2023",
          "https://example.org/?a=1&b=2",
        ),
        publication("Unsafe link", "2023", "javascript:alert(1)"),
        publication("Missing URL", "2023", ""),
        publication("", "2023"),
      ],
    }),
  );
  assert.equal((html.match(/<a\b/g) || []).length, 1);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /href="https:\/\/example.org\/\?a=1&amp;b=2"/);
  assert.doesNotMatch(html, /<script>|Unsafe link|Missing URL/);
});

test("bundled Publications contains all 74 source links and preserves the source year groups", () => {
  const category = defaults.resourceLibrary.categories.find(
    (item) => item.slug === "publications",
  );
  assert.ok(category);
  assert.equal(category.name, "Publications");
  assert.equal(category.resources.length, 74);
  assert.equal(new Set(category.resources.map((item) => item.href)).size, 74);
  assert.deepEqual(
    category.resources.reduce<Record<string, number>>((counts, item) => {
      const year = item.year || "undated";
      counts[year] = (counts[year] || 0) + 1;
      return counts;
    }, {}),
    {
      "2023": 3,
      "2022": 8,
      "2021": 11,
      "2020": 5,
      "2019": 10,
      "2018": 8,
      "2017": 5,
      "2016": 3,
      "2015": 3,
      "2014": 2,
      "2013": 1,
      "2012": 2,
      "2011": 1,
      "2008": 2,
      "2007": 2,
      undated: 8,
    },
  );
  for (const item of category.resources) {
    assert.match(item.href, /^https:\/\//);
    assert.equal(item.format, "Link");
    assert.ok(item.title.trim());
  }
  assert.equal(
    category.resources[0].href,
    "https://onlinelibrary.wiley.com/doi/epdf/10.1111/dmcn.15445",
  );
  assert.equal(
    category.resources.at(-1)!.href,
    "https://www.disabilityasia.org/_files/ugd/6de1c5_13a3aae24024418db8f3ad4a9981740a.pdf",
  );
});

test("the targeted migration preserves existing categories, keys and uploaded assets", () => {
  const existing = {
    _key: "existing-category",
    name: "Edited brochures",
    slug: "brochures",
    resources: [
      {
        _key: "edited-resource",
        title: "Edited title",
        href: {
          _type: "cmsFile",
          upload: { asset: { _ref: "file-test-pdf" } },
        },
      },
    ],
  };
  const content = { categories: [existing], otherField: "keep me" };
  const result = appendPublicationsCategory(content, {
    _key: "publications",
    name: "Publications",
    slug: "publications",
    resources: [],
  });
  assert.ok(result);
  assert.deepEqual(result[0], existing);
  assert.equal(result[1].slug, "publications");
  assert.deepEqual(content, { categories: [existing], otherField: "keep me" });
  assert.equal(
    appendPublicationsCategory(
      { categories: result },
      {
        slug: "publications",
        resources: ["should not restore deleted entries"],
      },
    ),
    null,
  );
  assert.throws(() =>
    appendPublicationsCategory(
      { categories: "invalid" },
      { slug: "publications" },
    ),
  );
});

test("publication links round-trip through the Sanity file shape without losing years or URLs", () => {
  const encoded = encodeContent(
    defaults.resourceLibrary,
    contentShapes.resourceLibrary,
  ) as Record<string, unknown>;
  const resolved = resolveDocuments([
    {
      _id: "csf-resourceLibrary",
      _type: "csf_resourceLibrary",
      content: encoded,
    },
  ]);
  const publications = resolved.resourceLibrary.categories.find(
    (category) => category.slug === "publications",
  );
  assert.ok(publications);
  assert.equal(publications.resources.length, 74);
  assert.equal(
    publications.resources[0].href,
    "https://onlinelibrary.wiley.com/doi/epdf/10.1111/dmcn.15445",
  );
  assert.equal(publications.resources[0].year, "2023");
  assert.equal(publications.resources.at(-1)!.year, "");
});

test("Studio supports Link resources with editable year and URL and hides media-only fields", () => {
  const schema = Schema.compile({
    name: "publications-test",
    types: schemaTypes,
  });
  const library = schema.get("csf_resourceLibrary") as ObjectSchemaType;
  const content = library.fields.find((field) => field.name === "content")!
    .type as ObjectSchemaType;
  const categories = content.fields.find(
    (field) => field.name === "categories",
  )!.type as ArraySchemaType;
  const category = categories.of[0] as ObjectSchemaType;
  const resources = category.fields.find((field) => field.name === "resources")!
    .type as ArraySchemaType;
  const resource = resources.of[0] as ObjectSchemaType;
  const format = resource.fields.find((field) => field.name === "format")!
    .type as StringSchemaType;
  assert.ok(format.options?.list?.includes("Link"));
  assert.equal(
    resource.fields.find((field) => field.name === "year")!.type.jsonType,
    "string",
  );
  const href = resource.fields.find((field) => field.name === "href")!
    .type as ObjectSchemaType;
  assert.ok(href.fields.some((field) => field.name === "url"));
  for (const name of ["thumbnail", "description"]) {
    const hidden = resource.fields.find((field) => field.name === name)!.type
      .hidden;
    assert.equal(typeof hidden, "function");
    if (typeof hidden === "function") {
      assert.equal(
        hidden({ parent: { format: "Link" } } as Parameters<typeof hidden>[0]),
        true,
      );
      assert.equal(
        hidden({ parent: { format: "Image" } } as Parameters<typeof hidden>[0]),
        false,
      );
    }
  }
});

test("the shared browser renders Publications as year-grouped links for both page instances", () => {
  const category = defaults.resourceLibrary.categories.find(
    (item) => item.slug === "publications",
  ) as ResourceCollection;
  for (const idPrefix of ["resources-library", "advocacy-resource-library"]) {
    const html = renderToStaticMarkup(
      <ContentProvider content={resolveDocuments([])}>
        <ResourceLibraryBrowser categories={[category]} idPrefix={idPrefix} />
      </ContentProvider>,
    );
    assert.match(html, /role="tab"[^>]*aria-selected="true"/);
    assert.equal((html.match(/<a\b/g) || []).length, 74);
    assert.match(html, new RegExp(`id="${idPrefix}-publications-2023"`));
    assert.match(html, />Research Reports<\/h3>/);
    assert.doesNotMatch(html, /<img\b|<svg\b|aspect-\[/);
  }
});
