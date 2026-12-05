import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useSiteContent } from "@/sanity/lib/provider";

export default function Breadcrumbs({
  pathname,
  labels,
}: {
  pathname: string;
  labels: Record<string, string>;
}) {
  const { components_Breadcrumbs: copy } = useSiteContent();
  const path = pathname.replace(/\/$/, "");
  const current = labels[path];
  if (!current) return null;

  const ancestors: { href: string; label: string }[] = [];
  let href = "";
  for (const segment of path.slice(1).split("/").slice(0, -1)) {
    href += `/${segment}`;
    if (labels[href]) ancestors.push({ href, label: labels[href] });
  }
  if (!ancestors.length) return null;

  return (
    <nav
      aria-label={copy.aria_label_Breadcrumb}
      className="border-b border-black/10 bg-white"
    >
      <ol
        role="list"
        className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-sm text-black/70 sm:px-6 lg:px-4"
      >
        {ancestors.map(({ href, label }) => (
          <li key={href} className="flex items-center gap-2">
            <Link
              href={href}
              className="underline-offset-4 hover:text-secondary hover:underline"
            >
              {label}
            </Link>
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          </li>
        ))}
        <li className="min-w-0">
          <span
            aria-current="page"
            className="break-words font-semibold text-secondary"
          >
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
