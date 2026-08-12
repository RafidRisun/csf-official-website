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
    <div className="relative flex h-64 w-screen left-1/2 -translate-x-1/2 items-center justify-center overflow-hidden bg-black sm:h-80 md:h-96 lg:h-[27.5rem]">
      {/* Background Image */}
      <Image
        src={imageUrl || "/images/school.jpg"}
        alt={title || "Page Header Image"}
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover"
      />

      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 z-10 bg-black/30" />

      {/* Title Container */}
      <div className="relative z-20 flex w-full max-w-7xl items-center justify-start px-4 sm:px-6 lg:px-8">
        <h1 className="font-afacad text-3xl font-medium leading-tight text-white drop-shadow-md sm:text-4xl md:text-6xl lg:text-7xl">
          {title || "Title"}
        </h1>
      </div>

      {/* Bottom Wave Decorative SVG */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 w-full overflow-hidden leading-none hidden lg:block">
        <Image
          src="/svg/wave-white.svg"
          alt="header-wave"
          width={1920}
          height={120}
          priority
          className="block h-auto w-full min-w-full object-fill"
        />
      </div>
    </div>
  );
}
