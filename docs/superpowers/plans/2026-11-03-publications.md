# Publications Resource Category Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement these tasks in this session.

**Goal:** Add Publications to the shared resource browser, containing the links on https://www.disabilityasia.org/publications grouped by year.

**Architecture:** Reuse the resource category and item models, adding a Link format to Sanity. Render Publications as a plain list grouped by year, descending, with undated reports last. Append only the new category to the published Sanity library and any existing draft, preserving all other fields, uploads, categories, and edits.

**Tech Stack:** Next.js 16.3.8, React 19, Sanity, Node test runner.

**Spec:** User request dated 2026-11-03; keep existing resource categories and add all source publication/report links, editable in Sanity.

## Global Constraints

- Read installed Next.js documentation before code changes.
- Preserve the current uncommitted contact form integration and unrelated edits.
- Use real source labels and URLs; preserve the years listed by the source and leave undated report years empty.
- Publications contains links only, with no thumbnail cards or preview placeholders.
- Preserve distinct citations that share a URL; ignore the source's repeated bare-URL annotation.
- Sanity fields must support external URLs, Link format, and editable publication years.
- Migration must be revision-checked, idempotent, back up affected documents, and preserve drafts as drafts.
- Missing new UI copy in existing published documents must have a fallback.

## Review Focus

- Existing content remains authoritative after the targeted append.
- Links retain their exact source destinations and open safely in new tabs.
- Multiple publications sharing a year or URL remain visible.
- Undated reports are not assigned fabricated years.
- Empty categories retain the existing empty-state behavior.

### Task 1: Source content and link rendering

**Files:** `sanity/content/defaults.json`, `constants/resources.ts`, `components/resources/PublicationLinks.tsx`, `components/resources/ResourceLibraryBrowser.tsx`, `tests/publications.test.tsx`.

- [x] Extract source citations, link destinations, and heading years; inspect counts and duplicates.
- [x] Write and run failing tests for year grouping, safe link markup, undated entries, and source completeness.
- [x] Add bundled Publications content and a link-only renderer, preserving the existing browser layout for other categories.
- [x] Run publication tests; seven pass, including both shared browser instances.

### Task 2: Sanity editing and migration

**Files:** `sanity/schemaTypes/index.ts`, `sanity/content/publications.ts`, `scripts/sanity-migrate-publications.ts`, `docs/SANITY.md`, `package.json`.

- [x] Add Link format to Studio and clarify URL/year fields; hide media-only fields for Link items.
- [x] Test migration preservation and idempotency; implement a targeted append for published and draft resource-library documents.
- [x] Preview and apply the migration using the existing server token, preserving a local backup.
- [x] Read the published document back and verify source link coverage and unchanged existing resources; a second migration run makes no writes.
- [x] Run publication/contact/CMS tests, schema validation, lint, TypeScript, build, and route checks. All pass; route checks cover 62 URLs.
- [x] Independent read-only review confirms source fidelity and no actionable findings. Both browser instances are covered by render tests.

## Verification record

- Imported 66 citations plus eight undated reports; source HTML and the extracted snapshot are retained in the ignored `.sanity/imports/` folder.
- Updated three documents atomically: the published resource library, its existing draft, and the published resource-browser labels.
- Backup: `.sanity/backups/publications-1793697330623.json`.
- Tests: Publications 7, CMS 20, Contact 8, route/site-content 9; lint and TypeScript pass.
- Sanity schema validation reports zero errors and zero warnings; production build succeeds.
- Browser check: selecting Publications on `/resources` renders 74 links, zero images, and 16 year/undated headings in the expected order. Visual preview saved to `.sanity/publications-preview.jpg`; the selected Publications tab remains open for review.
