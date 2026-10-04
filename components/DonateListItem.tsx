"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";

interface DonateListItemProps {
  url: string;
  title: string;
  description: string;
}

export default function DonateListItem({
  url,
  title,
  description,
}: DonateListItemProps) {
  const site = useSiteContent();
  const copy = site.components_DonateListItem;

  return (
    <div className="flex w-full flex-col items-start gap-3 py-5 sm:flex-row sm:items-start sm:gap-4 md:gap-5">
      {/* Icon Wrapper */}
      <div className="relative shrink-0 border border-white/20 bg-white/5 p-2 sm:p-2.5">
        <Image
          src={url}
          alt={title || copy.text_Donate_item_icon}
          width={40}
          height={40}
          className="h-8 w-8 object-contain sm:h-10 sm:w-10"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col gap-1 sm:gap-1.5">
        <h3 className="font-afacad text-lg font-bold text-white sm:text-xl">
          {title}
        </h3>
        <p className="font-lato text-sm leading-6 text-white/65 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
