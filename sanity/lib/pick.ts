import type { SiteContent } from "./types";

export function pickContent(
  content: SiteContent,
  keys: (keyof SiteContent)[],
): Partial<SiteContent> {
  return Object.fromEntries(keys.map((key) => [key, content[key]]));
}

export function sharedContent(content: SiteContent): Partial<SiteContent> {
  return pickContent(
    content,
    (Object.keys(content) as (keyof SiteContent)[]).filter(
      (key) =>
        key.startsWith("components_") ||
        [
          "facebookUrl",
          "socialIcons",
          "youtubeChannels",
          "contactDetails",
          "slideImages",
          "app_not_found",
        ].includes(key),
    ),
  );
}
