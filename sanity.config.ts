"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { projectId, dataset } from "./sanity/lib/config";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "csf-global",
  title: "CSF Global",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(
        (template) =>
          !template.schemaType.startsWith("csf_") &&
          template.schemaType !== "contactSubmission",
      ),
  },
  document: {
    actions: (actions, context) =>
      context.schemaType === "contactSubmission"
        ? actions.filter((action) => action.action === "delete")
        : context.schemaType.startsWith("csf_")
          ? actions.filter(
              (action) =>
                !["delete", "duplicate", "unpublish"].includes(
                  action.action || "",
                ),
            )
          : actions,
  },
});
