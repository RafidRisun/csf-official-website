import Image from "next/image";
import Link from "next/link";
import React from "react";

interface PeopleCardProps {
  id: number | string;
  image?: string;
  name: string;
  position: string;
}

export default function PeopleCard({
  id,
  image,
  name,
  position,
}: PeopleCardProps) {
  return (
    <Link
      href={`/who-we-are/our-people/${id}`}
      data-clickable-card
      className="group flex h-[28rem] w-full flex-col overflow-hidden border border-black/15 bg-white shadow-[6px_6px_0_0_rgba(33,30,32,0.16)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:shadow-[8px_8px_0_0_#ec1b23] sm:h-[30rem]"
    >
      {/* Profile Image Area */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-gray-100">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-200">
            <span className="text-sm font-medium text-gray-500">
              No Image Available
            </span>
          </div>
        )}
      </div>

      {/* Card Info Content */}
      <div className="flex h-40 flex-col justify-between gap-3 border-t-4 border-primary bg-white p-5 text-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
        <div className="flex flex-col gap-1">
          <h3 className="font-afacad text-xl font-bold tracking-tight text-gray-900 group-hover:text-white transition-colors duration-300 sm:text-2xl">
            {name}
          </h3>
          <p className="font-lato text-sm font-semibold text-primary">
            {position}
          </p>
        </div>

        <div className="flex items-center justify-end gap-1 text-sm font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
          <span>See Profile</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </Link>
  );
}
