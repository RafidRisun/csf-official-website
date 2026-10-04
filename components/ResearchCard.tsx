"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import Link from "next/link";
import {
  ClipboardList,
  Stethoscope,
  Apple,
  Earth,
  Scroll,
  Accessibility,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Map string keys to Lucide React components
const iconMap: Record<string, LucideIcon> = {
  ClipboardList,
  Stethoscope,
  Apple,
  Earth,
  Scroll,
  Accessibility,
};

export default function ResearchCard({
  id,
  iconName,
  image,
  title,
  description,
}: {
  id: number;
  iconName?: string;
  image?: string;
  title: string;
  description?: string;
}) {
  const site = useSiteContent();
  const copy = site.components_ResearchCard;

  // Fallback to ClipboardList if name doesn't match
  const IconComponent = (iconName && iconMap[iconName]) || ClipboardList;

  return (
    <Link
      href={`/what-we-do/our-research/${id}`}
      className="group relative flex h-[24rem] lg:h-[26rem] w-full flex-col overflow-hidden rounded-sm bg-white transition-all duration-300 hover:shadow-xl"
    >
      {/* Supports both current icon-based and legacy image-based cards. */}
      <div className="relative flex h-3/5 w-full items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-primary/5">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <IconComponent className="h-20 w-20 stroke-[1.25] text-primary transition-transform duration-500 ease-out group-hover:scale-110 sm:h-28 sm:w-28" />
        )}
      </div>

      {/* Content Container (Slides UP on Hover) */}
      <div className="absolute inset-x-0 bottom-0 top-[45%] flex flex-col justify-between bg-white p-5 transition-all duration-500 ease-in-out group-hover:top-0 group-hover:bg-black">
        <div className="flex flex-col gap-2.5 overflow-hidden">
          <h2 className="font-afacad text-xl font-bold text-black transition-colors duration-300 group-hover:text-white sm:text-2xl">
            {title}
          </h2>
          {description && (
            <p className="line-clamp-4 font-lato text-xs font-normal text-gray-700 transition-colors duration-300 group-hover:line-clamp-none group-hover:text-gray-200 sm:text-sm">
              {description}
            </p>
          )}
        </div>

        <span className="w-full pt-3 text-right font-lato text-base font-medium text-primary transition-colors duration-300 group-hover:text-white sm:text-lg">
          {copy.text_Read_More__}
        </span>
      </div>
    </Link>
  );
}
