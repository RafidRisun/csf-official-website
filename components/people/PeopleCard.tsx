"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import Link from "next/link";
import React from "react";

interface PeopleCardProps {
  id: number | string;
  image?: string;
  name: string;
  position: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export default function PeopleCard({
  id,
  image,
  name,
  position,
  onClick,
}: PeopleCardProps) {
  const site = useSiteContent();
  const copy = site.components_people_PeopleCard;

  return (
    <Link
      href={`/who-we-are/our-people/${id}`}
      className="group flex h-[28rem] w-full flex-col overflow-hidden rounded-md bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[30rem]"
      onClick={onClick}
    >
      {/* Profile Image Area */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-gray-100">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-200">
            <span className="text-sm font-medium text-gray-500">
              {copy.text_No_Image_Available}
            </span>
          </div>
        )}
      </div>

      {/* Card Info Content */}
      <div className="flex flex-col h-40 justify-between gap-3 p-5 bg-white text-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
        <div className="flex flex-col gap-1">
          <h3 className="font-afacad text-xl font-bold tracking-tight text-gray-900 group-hover:text-white transition-colors duration-300 sm:text-2xl">
            {name}
          </h3>
          <p className="font-lato text-sm font-semibold text-primary">
            {position}
          </p>
        </div>

        <div className="flex items-center justify-end gap-1 text-sm font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
          <span>{copy.text_See_Profile}</span>
          <span aria-hidden="true">{copy.text__}</span>
        </div>
      </div>
    </Link>
  );
}
