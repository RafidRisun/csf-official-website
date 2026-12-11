export function getYouTubeVideoId(value: unknown): string | null {
  if (typeof value !== "string") return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port)
    return null;

  let id: string | null = null;
  switch (url.hostname) {
    case "youtu.be":
      id = url.pathname.slice(1);
      break;
    case "youtube.com":
    case "www.youtube.com":
    case "m.youtube.com":
    case "www.youtube-nocookie.com":
      id =
        url.pathname === "/watch"
          ? url.searchParams.get("v")
          : (url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)$/)?.[1] ??
            null);
      break;
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}
