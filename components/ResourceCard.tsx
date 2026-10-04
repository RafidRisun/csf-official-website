"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import type { ResourceItem } from "@/constants/resources";
import Image from "next/image";
import Link from "next/link";

type ResourceCardProps = {
  category: string;
  categorySlug?: string;
  resource: ResourceItem;
};

export default function ResourceCard({
  category,
  categorySlug,
  resource,
}: ResourceCardProps) {
  const site = useSiteContent();
  const copy = site.components_ResourceCard;

  const isMedia = (categorySlug || category).toLowerCase() === "media";

  return (
    <Link
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={formatContent(copy.template_Open__value0_, {
        value0: resource.title,
      })}
      title={resource.title}
      className={`group relative block w-full min-w-0 max-w-full cursor-pointer overflow-hidden bg-[#f4f4f4] shadow-md transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        isMedia ? "aspect-square" : "aspect-[3/4]"
      }`}
    >
      {!resource.thumbnail ? (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary text-white">
          <div className="absolute inset-y-0 left-0 w-2 bg-primary" />
          <svg viewBox="0 0 64 80" aria-hidden="true" className="h-20 w-16">
            <path
              d="M8 2h31l17 17v59H8z"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M39 2v17h17M18 36h28M18 48h28M18 60h20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </div>
      ) : (
        <Image
          src={resource.thumbnail}
          alt={resource.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`transition-transform duration-500 ease-out group-hover:scale-105 ${
            isMedia ? "object-cover" : "object-contain p-2"
          }`}
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-black/10 transition-colors duration-300 group-hover:border-primary/70"
      />
    </Link>
  );
}
