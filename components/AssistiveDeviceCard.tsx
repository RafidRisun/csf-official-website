"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import React from "react";

interface AssistiveDeviceCardProps {
  id?: number;
  image: string;
  title: string;
  description: string;
}

export default function AssistiveDeviceCard({
  image,
  title,
  description,
}: AssistiveDeviceCardProps) {
  const site = useSiteContent();
  const copy = site.components_AssistiveDeviceCard;

  return (
    <div className="group flex w-full flex-col gap-3 rounded-xl bg-white transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 sm:aspect-[16/10]">
        <Image
          src={image}
          alt={title || copy.text_Assistive_device_image}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-col gap-2 px-1 py-2 sm:px-2">
        <h3 className="font-lato text-lg font-bold text-gray-900 transition-colors group-hover:text-primary sm:text-xl">
          {title}
        </h3>
        <p className="font-lato text-sm font-normal leading-relaxed text-gray-600 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
