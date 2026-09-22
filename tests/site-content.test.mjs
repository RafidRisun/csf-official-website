import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000";

async function getPage(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  assert.equal(response.status, 200, `${pathname} should render successfully`);
  return response.text();
}

test("both resource libraries classify the former guideline files as posters", async () => {
  for (const pathname of ["/resources", "/what-we-do/advocacy/2"]) {
    const html = await getPage(pathname);

    assert.doesNotMatch(html, />Guidelines</);
    assert.match(html, />Posters</);
    assert.match(html, /Early Detection/);
    assert.match(html, /Types of Disabilities/);
    assert.match(html, /What is BCPR\?/);
  }
});

test("both resource libraries limit Media to the public gallery folder", async () => {
  for (const pathname of ["/resources", "/what-we-do/advocacy/2"]) {
    const html = await getPage(pathname);

    assert.match(
      html,
      />Media<\/span><span aria-hidden="true" class="text-primary">16<\/span>/,
    );
    assert.match(html, /\/images\/gallery\/1\.jpg/);
    assert.match(html, /\/images\/gallery\/16\.jpg/);
    assert.doesNotMatch(html, /\/images\/home\/1\.jpg/);
    assert.doesNotMatch(html, /\/images\/partners\/1\.png/);
  }
});

test("resource cards render as accessible preview-only links on both libraries", async () => {
  for (const pathname of ["/resources", "/what-we-do/advocacy/2"]) {
    const html = await getPage(pathname);

    assert.match(html, /aria-label="Open CSF at a Glance"/);
    assert.doesNotMatch(html, />CSF at a Glance<\/h2>/);
    assert.doesNotMatch(html, /View Resource/);
  }
});

test("sitewide social and footer information uses the current CSF details", async () => {
  const html = await getPage("/");

  assert.match(html, /facebook\.com\/profile\.php\?id=61571724431877/);
  assert.match(html, /youtube\.com\/@csfglobal9926/);
  assert.match(html, /youtube\.com\/@csfglobal9073/);
  assert.match(html, /Channel 1/);
  assert.match(html, /Channel 2/);
  assert.match(html, /Apartment -A1 &amp; B3, House– 09, Road– 2\/1/);
  assert.match(html, /\+880-2-9855731/);
  assert.match(html, /\+880-1620408676/);
  assert.match(html, /\+88-02-9841513/);
  assert.match(html, /csfglobalinfo@gmail\.com/);
  assert.doesNotMatch(html, /WhatsApp/i);
  assert.doesNotMatch(html, /LinkedIn/i);
});
