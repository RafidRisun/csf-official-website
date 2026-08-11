import Image from "next/image";
import React from "react";

export default function PageHeader({
  imageUrl,
  title,
}: {
  imageUrl: string;
  title: string;
}) {
  return (
    <div className="relative flex w-full items-center justify-center h-64 sm:h-80 md:h-96 lg:h-[27.5rem] overflow-hidden bg-black">
      {/* Background Image */}
      <Image
        src={imageUrl || "/images/school.jpg"}
        alt={title || "Page Header Image"}
        fill
        priority
        sizes="100vw"
        className="object-cover z-0"
      />

      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Title Container */}
      <div className="relative z-20 flex w-full max-w-7xl items-center justify-start px-4 sm:px-6 lg:px-8">
        <h1 className="font-afacad text-3xl font-medium text-white sm:text-4xl md:text-6xl lg:text-7xl leading-tight drop-shadow-md">
          {title || "Title"}
        </h1>
      </div>

      {/* Bottom Wave Decorative SVG */}
      <div className="absolute bottom-0 left-0 z-30 w-full pointer-events-none">
        <Image
          src="/svg/wave-white.svg"
          alt="header-wave"
          width={1920}
          height={200}
          className="h-auto w-full object-cover object-bottom"
        />
      </div>
    </div>
  );
}
