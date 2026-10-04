"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";

type PageHeaderProps = {
  imageUrl: string;
  title: string;
  imagePosition?: string;
};

export default function PageHeader({
  imageUrl,
  title,
  imagePosition = "center",
}: PageHeaderProps) {
  const site = useSiteContent();
  const copy = site.components_PageHeader;

  return (
    <header className="relative isolate flex min-h-[16rem] sm:min-h-[20rem] md:min-h-[24rem] w-full items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <Image
        src={imageUrl || copy.text__images_school_jpg}
        alt={title || copy.text_Header_image}
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: imagePosition }}
        className="-z-20 object-cover"
      />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 -z-10 bg-black/50" />

      {/* Title Only Container */}
      <div className="mx-auto w-full max-w-7xl px-5 py-12 text-start sm:px-8 lg:px-4">
        <h1 className="font-afacad text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {title || copy.text_Title}
        </h1>
      </div>
    </header>
  );
}
