# CSF Global content editing

The website is connected to Sanity project **ye4vm28j**, dataset **production** (organization **o268hfqhk**). The editor is embedded at `/studio`. Sign in with a Sanity account that has access to this project; the public website cannot write to the dataset.

## First-time setup

1. Copy `.env.example` to `.env.local` if the local file does not already exist. Keep the project ID and dataset shown above.
2. In Sanity Manage → project → API → Tokens, create an **Editor** token. Put it in `.env.local` as `SANITY_API_WRITE_TOKEN`. Never put this token in a `NEXT_PUBLIC_` variable or commit the file.
3. Run `npm run sanity:seed` to validate the bundled initial content and asset paths. This is a dry run.
4. Run `npm run sanity:import` to upload existing images/PDFs and publish the initial content. It uses deterministic document IDs, skips existing documents and drafts, and never overwrites editorial changes. A failed run can safely be rerun. Sanity deduplicates uploads by file contents.
5. In Sanity Manage → API → CORS origins, allow `http://localhost:3000` **with credentials**, and your production website origin **with credentials**. Add the precise origin, not `/studio` and not a wildcard.
6. Run `npm run dev`, visit `/studio`, sign in, edit and **Publish**.

The organization already owns the project; no new project or paid service is created by the application. The import token is only used by the local import script and can be revoked after the initial import.

Published singleton IDs use `csf-` (hyphens), not dots: Sanity treats dotted IDs as private paths. During initial setup, private first-import copies were replaced atomically; their complete content is retained under `migrationBackup.` IDs as `csfMigrationBackup` documents. They are recovery copies, not active editor documents; the website and Studio use only the hyphenated IDs.

## Where to edit

| Studio section                                    | Content                                                                                                                                                |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pages                                             | Page headings, copy, button labels/links, form labels/placeholders, page-header images and repeatable page-specific sections/statistics                |
| Content collections                               | Services, research, news, networks, people, vacancies, milestones, empowerment, advocacy, slideshow, core work, gallery, partners and resource library |
| Shared components & labels                        | Navigation (including submenus), footer, card buttons, slideshow copy, empty states, accessible labels and map labels                                  |
| Contact Details / Facebook Url / YouTube channel | Shared contact and social information. Keep one YouTube entry: the direct link now uses the former Channel 2.                                            |
| Site title & search description                   | Browser/search title and description                                                                                                                   |

For a new service, research item, news story, network, person, vacancy, empowerment or advocacy entry, add an item in the corresponding collection. Give it a **unique positive numeric ID**. Its detail URL uses that ID, so keep existing IDs unchanged. Lists and detail pages read the same entry and new detail URLs do not require a redeployment.

Under Content collections → Social icons, replace the Facebook and YouTube images used by the navbar (desktop/mobile) and footer. The initial icons use the files in `public/images/socials`.

Under **Content collections → Partners**, edit each partner's name (also the logo's accessible text), **Website URL**, and uploaded logo. Add, remove or drag partners to reorder them. This single list supplies Home, Who We Are, and Our Network. Website links open in a new tab; a blank URL leaves the logo visible without a link. The homepage strip pauses on hover and becomes a stationary, wrapping list during keyboard navigation so every link stays visible. Edit the new section heading and description under **Pages → Who We Are / Our Network**.

For an existing dataset, `npx tsx scripts/sanity-migrate-partners.ts` previews the targeted partner upgrade; add `--write` to apply it with the local Editor token. It preserves uploads, crop/hotspot settings, keys, ordering and existing edits, includes existing drafts without publishing them, checks document revisions, and saves the originals in the git-ignored `.sanity/backups/` folder. It is safe to rerun. The stored image shape remains compatible with the previous deployment. Do not rerun a full content import to perform this update.

Article/program **Body** fields show every block's editable fields inline, in order: paragraphs, headings, lists, quotes, callouts, images and videos. No need to open each block in a separate dialog. Drag the block headers to reorder them, and use their menus to insert, duplicate or remove blocks. Use the Type dropdown to choose the block kind; only the relevant fields are shown. Heading levels must be 1–6.

Image fields have **Upload / select image** (with crop/hotspot) and an existing local URL fallback. The upload takes precedence. To remove an image entirely, clear both fields. Native file fields accept resource PDFs, images and videos. Set each resource's Format, give it an accessible title, and upload its preview image in Thumbnail. The migrated PDFs already have thumbnails. A file with no thumbnail keeps an accessible clickable fallback preview.

The resource library is shared by `/resources` and `/what-we-do/advocacy/2`. Initial Media entries come **only** from `public/images/gallery`. Initial posters and brochures come from their real folders under `public/images/resources`. After migration, manage categories/files in Sanity; adding a local file alone does not publish it.

Under **Content collections → Resource library → Categories → Publications**, edit each link's **Title**, **Year**, and **Href → File or external URL**. Set **Format** to **Link**; thumbnail and description fields are hidden for links. Keep the category slug `publications` to use the list grouped by year, newest first. Leave Year blank for undated reports. Reorder entries within each year by dragging them in Studio. Publications displays plain links in both resource browsers.

The initial Publications category contains 74 citation/report links imported from [AIDD Publications](https://www.disabilityasia.org/publications) on 2026-11-03. Years follow the source headings, including eight reports without a listed year. The source's repeated bare-URL annotation is not a separate publication. This is an editable import, not an automatic ongoing sync.

For an existing dataset, `npm run sanity:migrate-publications` previews the targeted append. Run `npx tsx scripts/sanity-migrate-publications.ts --write` to apply it. The migration preserves existing resource categories, files, uploads and drafts, checks revisions, backs up affected documents to `.sanity/backups/`, and verifies the saved data. Rerunning it leaves an existing Publications category untouched, including editorial removals. Do not rerun a full import to update an existing library.

People's Group/Place must match a group Value in Pages → Who We Are / Our People. Group labels can be renamed independently. Navigation and card links can be edited, but adding a navigation link does not create a new top-level Next.js route.

Some labels contain placeholders such as `{value0}`. Keep those placeholders when changing the surrounding wording. SVG map geometry, CSS/layout, technical route IDs and decorative empty image alt text are not editorial copy. Country/district display labels are editable separately from the fixed SVG geography.

## Publishing and deployment

Published content is fetched on the server and cached for **60 seconds**. After publication, a request may briefly get cached content while Next.js refreshes it. Refresh again after the cache window. Draft changes are not displayed publicly.

For immediate cache invalidation, set a strong `SANITY_REVALIDATE_SECRET` in Vercel and locally, then create a Sanity GROQ webhook:

- URL: `https://YOUR-DOMAIN/api/sanity/revalidate`
- Trigger: create/update/delete; filter: `_type match "csf_*" && !(_id in path("drafts.**"))`
- Method: POST; projection: `{_id, _type}`; secret: the same value.

The endpoint verifies Sanity's signature before invalidating the cache. It is disabled without the secret. Automatic 60-second revalidation works without a webhook.

In Vercel set `NEXT_PUBLIC_SANITY_PROJECT_ID=ye4vm28j` and `NEXT_PUBLIC_SANITY_DATASET=production` before building. These public values also have checked-in defaults for this project. **Do not deploy the write token**. An optional `SANITY_API_READ_TOKEN` is only necessary for a private dataset; it stays server-side. Use a current Node 22 LTS patch (at least 22.13) or Node 24 for the current Sanity tooling.

If Sanity is unavailable or an initial content document has not been created, the website uses the bundled initial copy. Once a document is published, it is authoritative: clearing text or an array does not restore old content. Singleton deletion/unpublishing is disabled in the editor; clear its contents instead.

## Developer checks

```
npm run test:cms
npm run sanity:validate
npm run lint
npm run build
```

The editable model is defined in `sanity/content/defaults.json` (initial content), `sanity/content/model.ts` (typed shape and encoding), and `sanity/schemaTypes/index.ts` (native Studio fields). Front-end page/component copy reads this model through the server content loader or the client content provider. Legacy constants remain as source history but no longer drive the displayed content.

Contact forms and donation/payment processing are unchanged: Sanity manages their text and details, not form delivery or payment transactions.

Dependency note: Next.js was updated to 16.3.8 to resolve the critical advisories reported against the old 16.3.0 installation. The audit still reports transitive Sanity CLI/build-tool advisories. No forced major downgrade was applied; review these when updating the tooling. A passing build is not a clean security audit.
