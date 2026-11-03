import type { StructureResolver } from "sanity/structure";
import titles from "./content/titles.json";

export const structure: StructureResolver = (S) => {
  const entries = Object.entries(titles);
  const item = ([key, title]: [string, string]) =>
    S.listItem()
      .id(key)
      .title(title)
      .child(
        S.document()
          .schemaType(`csf_${key}`)
          .documentId(`csf-${key}`)
          .title(title),
      );
  return S.list()
    .title("CSF Global website")
    .items([
      S.listItem()
        .id("contact-submissions")
        .title("Contact submissions")
        .child(
          S.documentTypeList("contactSubmission")
            .title("Contact submissions")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }])
            .initialValueTemplates([]),
        ),
      S.divider(),
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Page copy and sections")
            .items(entries.filter(([key]) => key.startsWith("app_")).map(item)),
        ),
      S.listItem()
        .title("Content collections")
        .child(
          S.list()
            .title("Add, remove and reorder content")
            .items(
              entries
                .filter(
                  ([key]) =>
                    !key.startsWith("app_") &&
                    !key.startsWith("components_") &&
                    ![
                      "seo",
                      "contactDetails",
                      "facebookUrl",
                      "youtubeChannels",
                    ].includes(key),
                )
                .map(item),
            ),
        ),
      S.listItem()
        .title("Shared components & labels")
        .child(
          S.list()
            .title("Navigation, footer, cards and interface text")
            .items(
              entries
                .filter(([key]) => key.startsWith("components_"))
                .map(item),
            ),
        ),
      S.divider(),
      ...entries
        .filter(([key]) =>
          ["seo", "contactDetails", "facebookUrl", "youtubeChannels"].includes(
            key,
          ),
        )
        .map(item),
    ]);
};
