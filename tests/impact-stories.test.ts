import assert from "node:assert/strict";
import test from "node:test";
import { getYouTubeVideoId } from "../lib/youtube";
import { resolveDocuments } from "../sanity/lib/resolve";

test("impact stories accept YouTube share, watch and embed links", () => {
  for (const url of [
    "https://youtu.be/abcdefghijk?si=example",
    "https://www.youtube.com/watch?v=abcdefghijk",
    "https://www.youtube-nocookie.com/embed/abcdefghijk",
  ]) {
    assert.equal(getYouTubeVideoId(url), "abcdefghijk");
  }
});

test("all three featured defaults have video IDs and editors can clear the collection", () => {
  const defaults = resolveDocuments([]).homeImpactVideos.items;
  assert.deepEqual(
    defaults.map((video) => getYouTubeVideoId(video.youtubeUrl)),
    ["Jnk6qy4wOgo", "93pGLV03r24", "e3KmGBQZJR4"],
  );
  const edited = resolveDocuments([
    {
      _id: "csf-homeImpactVideos",
      _type: "csf_homeImpactVideos",
      content: { items: [] },
    },
  ]);
  assert.deepEqual(edited.homeImpactVideos.items, []);
});

test("impact stories reject channel links, spoofed hosts and invalid IDs", () => {
  for (const url of [
    "https://www.youtube.com/@csfglobal9073",
    "https://youtube.com.example.org/watch?v=abcdefghijk",
    "https://youtu.be/too-short",
    "javascript:alert(1)",
  ]) {
    assert.equal(getYouTubeVideoId(url), null);
  }
});
