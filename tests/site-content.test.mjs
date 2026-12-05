import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000";

async function getPage(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  assert.equal(response.status, 200, `${pathname} should render successfully`);
  return response.text();
}

test("breadcrumbs start at the top-level section and identify the current page", async () => {
  const pages = [
    ["/who-we-are/our-people", ["/who-we-are"], "Our People"],
    [
      "/who-we-are/our-people/1",
      ["/who-we-are", "/who-we-are/our-people"],
      "Dr. M A Muhit",
    ],
  ];

  for (const [path, ancestors, current] of pages) {
    const html = await getPage(path);
    const trail = html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(trail, path);
    assert.deepEqual(
      [...trail.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((link) => link[1]),
      ancestors,
      path,
    );
    assert.equal(trail.match(/aria-current="page"[^>]*>([^<]+)<\/span>/)?.[1], current);
  }

  for (const path of [
    "/",
    "/donate",
    "/resources",
    "/stay-connected",
    "/what-we-do",
    "/who-we-are",
    "/work-with-us",
    "/studio",
    "/who-we-are/our-people/999999",
  ]) {
    assert.doesNotMatch(await getPage(path), /<nav aria-label="Breadcrumb"/, path);
  }
});

test("partner logos link to their websites on home, Who We Are and Our Network", async () => {
  for (const pathname of ["/", "/who-we-are", "/who-we-are/our-network"]) {
    const html = await getPage(pathname);
    const links = [
      ...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g),
    ];
    const cpa = links.filter(
      (link) =>
        link[1] === "https://cerebralpalsy.org.au/" && /<img\b/.test(link[2]),
    );
    assert.ok(cpa.length > 0, `${pathname} should have a linked partner logo`);
    assert.match(cpa[0][0], /alt="Cerebral Palsy Alliance"/);
    assert.match(cpa[0][0], /target="_blank"/);
    assert.match(cpa[0][0], /rel="noopener noreferrer"/);
    assert.ok(
      links.some(
        (link) => link[1] === "https://pmecs.org/" && /<img\b/.test(link[2]),
      ),
      pathname,
    );
    if (pathname.endsWith("our-network")) {
      const network = html.indexOf(">Our Network</h2>");
      const partners = html.indexOf(">Our Partners</h2>");
      assert.ok(
        network >= 0 && partners > network,
        "partners should follow Our Network",
      );
    }
  }
});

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

test("both resource libraries retain the 16 gallery entries after CMS asset migration", async () => {
  for (const pathname of ["/resources", "/what-we-do/advocacy/2"]) {
    const html = await getPage(pathname);

    assert.match(
      html,
      />Media<\/span><span aria-hidden="true" class="text-primary">16<\/span>/,
    );
    assert.match(html, /Gallery 1/);
    assert.match(html, /Gallery 16/);
    // Sanity serves uploaded assets by hash; local URLs remain the outage fallback.
    assert.match(
      html,
      /\/images\/gallery\/1\.jpg|https:\/\/cdn\.sanity\.io\/files\/ye4vm28j\/production\//,
    );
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
  assert.doesNotMatch(html, /youtube\.com\/@csfglobal9926/);
  assert.match(html, /youtube\.com\/@csfglobal9073/);
  assert.doesNotMatch(html, /Channel [12]/);
  assert.match(html, /Apartment -A1 &amp; B3, House– 09, Road– 2\/1/);
  assert.match(html, /\+880-2-9855731/);
  assert.match(html, /\+880-1620408676/);
  assert.match(html, /\+88-02-9841513/);
  assert.match(html, /csfglobalinfo@gmail\.com/);
  assert.doesNotMatch(html, /WhatsApp/i);
  assert.doesNotMatch(html, /LinkedIn/i);
});

test("navbar and footer use image icons and a single direct YouTube link", async () => {
  const html = await getPage("/");
  for (const tag of ["nav", "footer"]) {
    const section = html.match(
      new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`),
    )?.[0];
    assert.ok(section, `${tag} should render`);
    const links = [
      ...section.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g),
    ];
    const youtube = links.filter((link) => link[1].includes("youtube.com"));
    assert.equal(
      youtube.length,
      1,
      `${tag} should have one YouTube destination`,
    );
    assert.ok(youtube[0][1].includes("@csfglobal9073"));
    assert.ok(
      /<img\b/.test(youtube[0][2]),
      `${tag} YouTube link should have an image icon`,
    );
    const facebook = links.find((link) => link[1].includes("facebook.com"));
    assert.ok(
      facebook && /<img\b/.test(facebook[2]),
      `${tag} Facebook link should have an image icon`,
    );
    assert.ok(
      !/<button\b[^>]*>[\s\S]*?YouTube[\s\S]*?<\/button>/i.test(section),
      `${tag} should not have a YouTube dropdown button`,
    );
  }
});
