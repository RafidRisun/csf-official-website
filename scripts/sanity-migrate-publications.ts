import { loadEnvConfig } from "@next/env";
import { createClient, type SanityDocument } from "@sanity/client";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import defaults from "../sanity/content/defaults.json";
import { contentShapes, encodeContent } from "../sanity/content/model";
import { appendPublicationsCategory } from "../sanity/content/publications";

loadEnvConfig(process.cwd());
const write = process.argv.includes("--write");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "ye4vm28j",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
  useCdn: false,
  perspective: "raw",
  token: process.env.SANITY_API_WRITE_TOKEN,
  timeout: 15000,
});

type Document = SanityDocument<{ content: Record<string, unknown> }>;
const libraryId = "csf-resourceLibrary";
const labelsId = "csf-components_resources_ResourceLibraryBrowser";
const reportLabel =
  defaults.components_resources_ResourceLibraryBrowser.text_Year_not_listed;
const ids = [libraryId, labelsId].flatMap((id) => [id, `drafts.${id}`]);
const sourceCategory = defaults.resourceLibrary.categories.find(
  (category) => category.slug === "publications",
)!;
const publications: Record<string, unknown> = {
  ...(encodeContent(
    sourceCategory,
    contentShapes.resourceLibrary.fields!.categories.item!,
  ) as Record<string, unknown>),
  _key: "publications",
  _type: "entry",
};

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    throw new Error("An Editor token is required to preserve existing drafts.");
  }
  const documents = await client.fetch<Document[]>("*[_id in $ids]", { ids });
  if (!documents.some((document) => document._id === libraryId)) {
    throw new Error(
      "The published resource library must exist before this migration.",
    );
  }
  let transaction = client.transaction();
  const changes: {
    document: Document;
    categories?: Record<string, unknown>[];
  }[] = [];
  for (const document of documents) {
    const baseId = document._id.replace(/^drafts\./, "");
    if (baseId === libraryId) {
      const categories = appendPublicationsCategory(
        document.content,
        publications,
      );
      if (!categories) {
        console.log(`Preserved existing Publications in ${document._id}.`);
        continue;
      }
      transaction = transaction.patch(document._id, (patch) =>
        patch
          .ifRevisionId(document._rev)
          .set({ "content.categories": categories }),
      );
      changes.push({ document, categories });
      console.log(
        `${write ? "Append" : "Would append"} ${sourceCategory.resources.length} publication links to ${document._id}.`,
      );
    } else if (
      !Object.hasOwn(document.content, "text_Year_not_listed") ||
      document.content.text_Year_not_listed === "Year not listed"
    ) {
      transaction = transaction.patch(document._id, (patch) =>
        patch
          .ifRevisionId(document._rev)
          .set({ "content.text_Year_not_listed": reportLabel }),
      );
      changes.push({ document });
      console.log(
        `${write ? "Add" : "Would add"} the undated-group label to ${document._id}.`,
      );
    }
  }
  if (!changes.length) {
    console.log("Publications are already configured. No writes needed.");
    return;
  }
  if (!write) {
    console.log("Dry run only. Add --write to apply this targeted migration.");
    return;
  }

  const backupDirectory = path.resolve(".sanity", "backups");
  await fs.mkdir(backupDirectory, { recursive: true });
  const backupPath = path.join(
    backupDirectory,
    `publications-${Date.now()}.json`,
  );
  await fs.writeFile(
    backupPath,
    JSON.stringify(
      changes.map(({ document }) => document),
      null,
      2,
    ),
    { flag: "wx" },
  );
  await transaction.commit();
  console.log(
    `Updated ${changes.length} documents atomically. Backup: ${backupPath}`,
  );

  const updated = await client.fetch<Document[]>("*[_id in $ids]", { ids });
  for (const { document: original, categories } of changes) {
    const document = updated.find((item) => item._id === original._id);
    assert.ok(document, `Missing updated document: ${original._id}`);
    if (categories) {
      assert.deepEqual(document.content, { ...original.content, categories });
      const imported = categories.find(
        (category) => category.slug === "publications",
      )!;
      assert.deepEqual(imported.resources, publications.resources);
    } else {
      assert.deepEqual(document.content, {
        ...original.content,
        text_Year_not_listed: reportLabel,
      });
    }
  }
  console.log(
    "Verified all imported links and years; existing resources, uploads, other fields and draft state are preserved.",
  );
}

main().catch((error: unknown) => {
  // API error objects may contain authorization metadata; never serialize them.
  const status =
    error && typeof error === "object" && "statusCode" in error
      ? error.statusCode
      : undefined;
  console.error(
    status
      ? `Publications migration failed (HTTP ${status}).`
      : "Publications migration failed. Check credentials, document structure, revisions and connectivity. No credentials were logged.",
  );
  process.exitCode = 1;
});
