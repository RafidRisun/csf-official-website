import { loadEnvConfig } from "@next/env";
import { createClient } from "@sanity/client";
import fs from "node:fs/promises";
import path from "node:path";
import defaults from "../sanity/content/defaults.json";
import { contentShapes, encodeContent } from "../sanity/content/model";

loadEnvConfig(process.cwd());
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "ye4vm28j";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const write = process.argv.includes("--write");
const token = process.env.SANITY_API_WRITE_TOKEN;
const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  useCdn: false,
  // Include drafts when checking for existing content before publishing seeds.
  perspective: "raw",
  token,
});
const publicRoot = path.resolve("public");
const assets = new Map<string, Promise<string>>();
const documents = Object.entries(defaults).map(([key, value]) => ({
  _id: `csf-${key}`,
  _type: `csf_${key}`,
  content: encodeContent(value, contentShapes[key]),
}));

function localFile(url: string) {
  if (!url.startsWith("/") || url.startsWith("//")) return null;
  const file = path.resolve(
    publicRoot,
    "." + decodeURIComponent(url.split("?")[0]),
  );
  if (!file.startsWith(publicRoot + path.sep))
    throw new Error(`Asset path is outside public/: ${url}`);
  return file;
}

async function walkAssets(value: unknown, upload: boolean): Promise<unknown> {
  if (Array.isArray(value)) {
    const result = [];
    for (const item of value) result.push(await walkAssets(item, upload));
    return result;
  }
  if (!value || typeof value !== "object") return value;
  const object = value as Record<string, unknown>;
  if (object._type === "cmsImage" || object._type === "cmsFile") {
    const file = localFile(String(object.url || ""));
    if (!file) return value;
    await fs.access(file); // Fail before any writes if a referenced asset is missing.
    const type = object._type === "cmsImage" ? "image" : "file";
    const key = `${type}:${file}`;
    if (!assets.has(key)) {
      assets.set(
        key,
        upload
          ? (async () => {
              const asset = await client.assets.upload(
                type,
                await fs.readFile(file),
                { filename: path.basename(file) },
              );
              console.log(`Uploaded ${path.relative(publicRoot, file)}`);
              return asset._id;
            })()
          : Promise.resolve(""),
      );
    }
    const id = await assets.get(key);
    return upload
      ? {
          ...object,
          upload: { _type: type, asset: { _type: "reference", _ref: id } },
        }
      : object;
  }
  const result: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(object))
    result[key] = await walkAssets(item, upload);
  return result;
}

async function main() {
  for (const document of documents) await walkAssets(document, false);
  console.log(
    `${documents.length} content documents and ${assets.size} local assets validated for ${projectId}/${dataset}.`,
  );
  if (!write) {
    console.log(
      "Dry run only. Use npm run sanity:import to upload and import.",
    );
    return;
  }
  if (!token)
    throw new Error(
      "Set SANITY_API_WRITE_TOKEN in .env.local. No changes were made.",
    );
  const ids = documents.flatMap((document) => [
    document._id,
    `drafts.${document._id}`,
  ]);
  const existing = new Set(
    await client.fetch<string[]>("*[_id in $ids]._id", { ids }),
  );
  assets.clear();
  let created = 0;
  for (const document of documents) {
    if (existing.has(document._id) || existing.has(`drafts.${document._id}`)) {
      console.log(`Preserved existing ${document._id}`);
      continue;
    }
    const content = await walkAssets(document.content, true);
    await client.createIfNotExists({ ...document, content });
    created++;
    console.log(`Imported ${document._id}`);
  }
  console.log(
    `Complete: ${created} documents imported. Existing published content and drafts were never overwritten.`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "Import failed.");
  process.exitCode = 1;
});
