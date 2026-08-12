"use client";

import { slideImages } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function SlideShow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 6000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-black min-h-[500px] sm:min-h-[600px] h-[calc(100vh-160px)] md:h-[calc(100vh-280px)]">
      {/* Background Images */}
      {slideImages.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`banner ${index + 1}`}
          fill
          priority={index === 0}
          className={`absolute inset-0 object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "z-10 opacity-100" : "z-0 opacity-0"
          }`}
        />
      ))}

      {/* Dark overlay gradient to ensure text contrast across viewports */}
      <div className="absolute inset-0 z-15 bg-gradient-to-t from-black/60 via-black/30 to-black/40 lg:bg-none" />

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 z-20 flex w-full items-center justify-center">
        <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-start justify-center p-4 sm:p-8 lg:p-12">
          <div className="flex flex-col items-start justify-center gap-6 sm:gap-10 md:gap-16">
            {/* Headlines Group */}
            <div className="flex flex-col gap-1 sm:gap-2">
              <h3 className="font-roboto text-2xl font-bold text-primary sm:text-4xl md:text-5xl lg:text-6xl">
                CSF Global
              </h3>
              <div className="flex flex-col gap-0">
                <h1 className="font-afacad text-3xl font-medium leading-tight text-white sm:text-5xl md:text-7xl lg:text-8xl">
                  Enabling Children
                </h1>
                <h1 className="font-afacad text-3xl font-medium leading-tight text-white sm:text-5xl md:text-7xl lg:text-8xl">
                  Empowering People
                </h1>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/how-we-work/our-services"
                className="bg-primary px-5 py-2.5 text-sm font-normal text-white transition-colors duration-300 hover:bg-secondary sm:px-6 sm:py-3 sm:text-lg"
              >
                Services
              </Link>
              <Link
                href="/donate"
                className="bg-black px-5 py-2.5 text-sm font-normal text-white transition-colors duration-300 hover:bg-primary sm:px-6 sm:py-3 sm:text-lg"
              >
                Donate
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decorative SVG */}
      <div className="absolute bottom-0 left-0 z-30 w-full pointer-events-none hidden lg:block">
        <Image
          src="/svg/wave-white.svg"
          alt="slide-show-wave"
          width={1920}
          height={200}
          className="h-auto w-full object-cover object-bottom"
        />
      </div>
    </div>
  );
}
