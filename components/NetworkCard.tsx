"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import Image from "next/image";
import Link from "next/link";

export default function NetworkCard({
  id,
  title,
  description,
  link,
  logo,
}: {
  id: number;
  title: string;
  description?: string;
  link?: string;
  logo?: string;
}) {
  const site = useSiteContent();
  const copy = site.components_NetworkCard;

  return (
    <Link
      href={link || `/who-we-are/our-network/${id}`}
      data-clickable-card
      className="group flex min-h-[18rem] w-full flex-col justify-between overflow-hidden border border-black/15 border-t-4 border-t-primary bg-white p-5 shadow-sm transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary sm:min-h-[20rem] sm:p-6"
    >
      {/* Top Header: Optional Logo & Title */}
      <div className="flex flex-col items-center gap-3">
        {/* Logo Container (Handles light/dark hover contrast) */}
        {logo && (
          <div className="relative h-22 w-32 shrink-0 overflow-hidden rounded p-1.5 transition-colors duration-300">
            <Image
              src={logo}
              alt={formatContent(copy.template__value0__logo, {
                value0: title,
              })}
              fill
              className="object-contain"
            />
          </div>
        )}

        <h2 className="font-afacad text-xl font-bold text-black transition-colors duration-300 group-hover:text-white sm:text-2xl line-clamp-2">
          {title}
        </h2>

        {description && (
          <p className="font-lato text-xs text-gray-600 transition-colors duration-300 group-hover:text-white/80 sm:text-sm line-clamp-3">
            {description}
          </p>
        )}
      </div>

      {/* Action CTA */}
      <span className="pt-4 text-right font-lato text-base font-medium text-primary transition-colors duration-300 group-hover:text-white sm:text-lg">
        {copy.text_Read_More__}
      </span>
    </Link>
  );
}
