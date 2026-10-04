import "server-only";

import { cache } from "react";
import { createClient } from "next-sanity";
import { apiVersion, contentTag, dataset, projectId } from "./config";
import { contentIds, resolveDocuments } from "./resolve";
import type { CmsDocument } from "./types";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_READ_TOKEN,
});

export const getSiteContent = cache(async () => {
  try {
    const documents = await client.fetch<CmsDocument[]>(
      '*[_id in $ids && !(_id in path("drafts.**"))]{_id, _type, content}',
      { ids: contentIds },
      { next: { revalidate: 60, tags: [contentTag] }, timeout: 10000 },
    );
    return resolveDocuments(documents);
  } catch (error) {
    // Keep the site available during an outage; credentials and query responses
    // must never be logged or passed to client components.
    console.error(
      "Sanity content unavailable; serving the bundled initial content.",
      error instanceof Error ? error.name : "FetchError",
    );
    return resolveDocuments([]);
  }
});
