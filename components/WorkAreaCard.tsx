"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import Link from "next/link";

type WorkAreaCardProps = {
  href: string;
  icon: string;
  title: string;
  description: string;
};

export default function WorkAreaCard({
  href,
  icon,
  title,
  description,
}: WorkAreaCardProps) {
  const site = useSiteContent();
  const copy = site.components_WorkAreaCard;

  return (
    <Link
      href={href}
      className="group relative flex h-[24rem] w-full cursor-pointer flex-col overflow-hidden bg-white transition-all duration-300 hover:z-10 hover:shadow-xl focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-[25rem]"
    >
      <div className="flex h-2/5 w-full items-center justify-center pb-6 transition-opacity duration-300 group-hover:opacity-20 group-focus-visible:opacity-20">
        <div className="relative h-24 w-24 transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:scale-110 sm:h-28 sm:w-28">
          <Image src={icon} alt="" fill className="object-contain" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[35%] flex flex-col justify-between bg-white p-6 transition-all duration-500 ease-in-out group-hover:top-0 group-hover:bg-black group-focus-visible:top-0 group-focus-visible:bg-black">
        <div className="flex flex-col gap-3 overflow-hidden">
          <h2 className="font-afacad text-2xl font-bold leading-tight text-black transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
            {title}
          </h2>
          <p className="line-clamp-5 font-lato text-sm leading-6 text-black/65 transition-colors duration-300 group-hover:line-clamp-none group-hover:text-white/75 group-focus-visible:line-clamp-none group-focus-visible:text-white/75">
            {description}
          </p>
        </div>

        <span className="border-t border-black/10 pt-4 text-right font-lato text-sm font-bold uppercase tracking-[0.12em] text-primary transition-colors duration-300 group-hover:border-white/20 group-hover:text-white group-focus-visible:border-white/20 group-focus-visible:text-white">
          {copy.text_Read_more__}
        </span>
      </div>
    </Link>
  );
}
