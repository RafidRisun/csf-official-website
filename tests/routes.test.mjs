import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";

const baseUrl = process.env.TEST_BASE_URL || "http://localhost:3000";
const content = JSON.parse(
  fs.readFileSync(
    new URL("../sanity/content/defaults.json", import.meta.url),
    "utf8",
  ),
);
function pages(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? pages(path.join(dir, entry.name))
        : [path.join(dir, entry.name)],
    );
}
const routes = pages("app")
  .filter((file) => file.endsWith(`${path.sep}page.tsx`) && !file.includes("["))
  .map((file) => "/" + file.split(path.sep).slice(1, -1).join("/"));
for (const [route, collection] of [
  ["/what-we-do/our-services", content.services],
  ["/what-we-do/our-research", content.research],
  ["/what-we-do/news-stories", content.news],
  ["/who-we-are/our-network", content.networks],
  ["/who-we-are/our-people", content.peopleData],
  ["/what-we-do/empowerment", content.empowermentPrograms],
  ["/what-we-do/advocacy", content.advocacyPrograms],
])
  for (const item of collection.items) routes.push(`${route}/${item.id}`);
routes.push("/work-with-us/vacancy/999999", "/studio");

test("all existing pages and content detail URLs render", async () => {
  const queue = [...new Set(routes)];
  const failures = [];
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (queue.length) {
        const route = queue.shift();
        try {
          const response = await fetch(`${baseUrl}${route}`, {
            signal: AbortSignal.timeout(60000),
          });
          const html = await response.text();
          if (response.status !== 200)
            failures.push(`${route}: ${response.status}`);
          if (
            /Application error: a (?:server|client)-side exception/.test(html)
          )
            failures.push(`${route}: application error`);
        } catch (error) {
          failures.push(`${route}: ${error.message}`);
        }
      }
    }),
  );
  assert.deepEqual(failures, []);
  console.log(`Verified ${routes.length} page/detail routes.`);
});

test("unknown URLs return the CMS-editable 404 page", async () => {
  const response = await fetch(`${baseUrl}/missing-csf-test-page`);
  assert.equal(response.status, 404);
  assert.match(await response.text(), /Page not found/);
});

test("cache invalidation rejects unsigned requests", async () => {
  const response = await fetch(`${baseUrl}/api/sanity/revalidate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  assert.ok([401, 503].includes(response.status));
});
