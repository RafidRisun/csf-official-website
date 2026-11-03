import type { ResourceItem } from "@/constants/resources";

type PublicationLinksProps = {
  resources: ResourceItem[];
  idPrefix: string;
  undatedLabel: string;
};

export default function PublicationLinks({
  resources,
  idPrefix,
  undatedLabel,
}: PublicationLinksProps) {
  const groups = new Map<string, ResourceItem[]>();
  for (const resource of resources) {
    if (!resource.title.trim()) continue;
    try {
      const url = new URL(resource.href);
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;
    } catch {
      continue;
    }
    const year = /^\d{4}$/.test(resource.year.trim())
      ? resource.year.trim()
      : "";
    const entries = groups.get(year) ?? [];
    entries.push(resource);
    groups.set(year, entries);
  }
  const sortedGroups = [...groups].sort(([first], [second]) => {
    if (!first) return 1;
    if (!second) return -1;
    return Number(second) - Number(first);
  });

  return (
    <div className="space-y-10">
      {sortedGroups.map(([year, publications]) => {
        const headingId = `${idPrefix}-publications-${year || "undated"}`;
        return (
          <section key={year} aria-labelledby={headingId}>
            <h3
              id={headingId}
              className="border-b-2 border-primary pb-3 font-afacad text-3xl font-bold text-secondary"
            >
              {year || undatedLabel}
            </h3>
            <ul className="divide-y divide-black/10">
              {publications.map((publication, index) => (
                <li key={`${publication.href}-${index}`} className="py-5">
                  <a
                    href={publication.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-words font-lato text-sm leading-7 text-secondary underline decoration-black/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-base"
                  >
                    {publication.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
