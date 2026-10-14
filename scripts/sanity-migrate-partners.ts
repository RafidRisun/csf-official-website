import { loadEnvConfig } from "@next/env";
import { createClient, type SanityDocument } from "@sanity/client";
import fs from "node:fs/promises";
import path from "node:path";
import defaults from "../sanity/content/defaults.json";
import {
  partnerSectionPatch,
  upgradePartner,
} from "../sanity/content/partners";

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
const partnerId = "csf-partners";
const networkId = "csf-app_who_we_are_our_network_page";
const whoId = "csf-app_who_we_are_page";
const ids = [partnerId, networkId].flatMap((id) => [id, `drafts.${id}`]);

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN)
    throw new Error(
      "An Editor token is required to check and preserve existing drafts.",
    );
  const documents = await client.fetch<Document[]>("*[_id in $ids]", {
    ids: [...ids, whoId],
  });
  for (const id of [partnerId, networkId])
    if (!documents.some((document) => document._id === id))
      throw new Error(`Missing published document: ${id}`);
  const who = documents.find((document) => document._id === whoId)?.content;
  const section = defaults.app_who_we_are_our_network_page;
  const copy = {
    title_Our_Partners: who?.title_Our_Partners ?? section.title_Our_Partners,
    text_Our_Partners_description:
      who?.text_We_work_with_academic__humanitarian__cli ??
      section.text_Our_Partners_description,
    template_Partner_organization__value0_:
      who?.template_Partner_organization__value0_ ??
      section.template_Partner_organization__value0_,
  };
  let transaction = client.transaction();
  const changed: Document[] = [];
  for (const document of documents.filter((document) =>
    ids.includes(document._id),
  )) {
    const baseId = document._id.replace(/^drafts\./, "");
    const set: Record<string, unknown> = {};
    if (baseId === partnerId) {
      if (!Array.isArray(document.content.items))
        throw new Error(
          `Partners are not an array in ${document._id}; no changes made.`,
        );
      const items = document.content.items.map(upgradePartner);
      if (JSON.stringify(items) !== JSON.stringify(document.content.items))
        set["content.items"] = items;
    } else {
      Object.assign(set, partnerSectionPatch(document, copy));
    }
    if (!Object.keys(set).length) continue;
    changed.push(document);
    transaction = transaction.patch(document._id, (patch) =>
      patch.ifRevisionId(document._rev).set(set),
    );
    console.log(
      `${write ? "Update" : "Would update"} ${document._id}: ${Object.keys(set).join(", ")}`,
    );
  }
  if (!changed.length) {
    console.log("Partner content is already up to date; no writes needed.");
    return;
  }
  if (!write) {
    console.log("Dry run only. Add --write to apply this targeted migration.");
    return;
  }
  // Back up only the targeted documents; no credentials are stored here.
  const backupDirectory = path.resolve(".sanity", "backups");
  await fs.mkdir(backupDirectory, { recursive: true });
  const backup = path.join(backupDirectory, `partners-${Date.now()}.json`);
  await fs.writeFile(backup, JSON.stringify(changed, null, 2), { flag: "wx" });
  await transaction.commit();
  console.log(
    `Updated ${changed.length} documents atomically. Existing drafts remain drafts. Backup: ${backup}`,
  );
}

main().catch((error: unknown) => {
  // Never serialize API errors: their request metadata can contain the token.
  const status =
    error && typeof error === "object" && "statusCode" in error
      ? error.statusCode
      : undefined;
  console.error(
    status
      ? `Partner migration failed (HTTP ${status}).`
      : "Partner migration failed. Check the Editor token, connectivity and document structure; no credentials were logged.",
  );
  process.exitCode = 1;
});
