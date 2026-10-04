"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import Link from "next/link";

export default function ServicesCard({
  id,
  icon,
  title,
  description,
}: {
  id: number;
  icon: string;
  title: string;
  description: string;
}) {
  const site = useSiteContent();
  const copy = site.components_ServicesCard;

  return (
    <Link
      href={`/what-we-do/our-services/${id}`}
      className="group relative flex h-[24rem] sm:h-[24rem] lg:h-[26rem] w-full flex-col overflow-hidden rounded-sm bg-white transition-all duration-300 hover:shadow-xl"
    >
      {/* Centered SVG Icon Container (Background area) */}
      <div className="flex h-2/5 w-full items-center justify-center pb-6 transition-opacity duration-300 group-hover:opacity-20">
        <div className="relative h-20 w-20 sm:h-28 sm:w-28 transition-transform duration-500 ease-out group-hover:scale-110">
          <Image src={icon} alt={title} fill className="object-contain" />
        </div>
      </div>

      {/* Content Container (Slides UP to cover 100% height on hover) */}
      <div className="absolute inset-x-0 bottom-0 top-[35%] flex flex-col justify-between bg-white p-5 transition-all duration-500 ease-in-out group-hover:top-0 group-hover:bg-black">
        <div className="flex flex-col gap-2.5 overflow-hidden">
          <h2 className="font-afacad text-xl font-bold text-black transition-colors duration-300 group-hover:text-white sm:text-2xl">
            {title}
          </h2>
          <p className="font-lato text-xs font-normal text-gray-700 transition-colors duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:text-gray-200 sm:text-sm">
            {description}
          </p>
        </div>

        <span className="w-full pt-3 text-right font-lato text-base font-medium text-primary transition-colors duration-300 group-hover:text-white sm:text-lg">
          {copy.text_Read_More__}
        </span>
      </div>
    </Link>
  );
}
