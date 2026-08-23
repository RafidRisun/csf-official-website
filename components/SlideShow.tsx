"use client";

import { slideImages } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SlideShow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slideImages.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="CSF Global introduction"
      className="relative isolate flex min-h-[600px] w-full items-center overflow-hidden bg-black sm:min-h-[640px] lg:h-[calc(100svh-84px)] lg:min-h-[620px] lg:max-h-[780px]"
    >
      {slideImages.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={`absolute inset-0 -z-20 object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.78)_38%,rgba(0,0,0,0.2)_78%),linear-gradient(0deg,rgba(0,0,0,0.55)_0%,transparent_45%)]" />
      <div className="absolute inset-y-0 left-0 w-2 bg-primary sm:w-3" />

      <div className="mx-auto flex w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-4">
        <div className="max-w-5xl">
          <p className="mb-4 flex items-center gap-3 font-afacad text-xs font-bold uppercase tracking-[0.22em] text-white/75 sm:text-sm">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            Bangladesh • Research • Service • Inclusion
          </p>
          <h1 className="font-afacad text-[5.25rem] font-bold leading-[0.72] tracking-[-0.065em] sm:text-[7rem] md:text-[8rem] lg:text-[9.5rem]">
            <span className="block text-primary lg:inline">CSF</span>
            <span className="block text-white lg:ml-6 lg:inline">Global</span>
          </h1>

          <p className="mt-8 border-y border-white/25 py-3 font-afacad text-2xl font-bold leading-tight text-white sm:mt-9 sm:py-4 sm:text-3xl lg:max-w-4xl lg:text-4xl">
            Enabling Children. <span className="text-primary">Empowering People.</span>
          </p>
          <p className="mt-5 max-w-2xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            Working with families and communities to create access to care,
            education, opportunity, and a life without barriers.
          </p>

          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9">
            <Link
              href="/how-we-work/our-services"
              className="bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary"
            >
              Explore our work →
            </Link>
            <Link
              href="/donate"
              className="border border-white bg-black/70 px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-primary hover:bg-primary"
            >
              Support a child
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-5 flex items-center gap-2 sm:bottom-8 sm:right-8 lg:right-[max(1rem,calc((100vw-80rem)/2))]">
        <span className="mr-2 font-afacad text-xs font-bold tracking-[0.15em] text-white/65">
          {String(currentSlide + 1).padStart(2, "0")} / {String(slideImages.length).padStart(2, "0")}
        </span>
        {slideImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : undefined}
            className={`h-2.5 transition-[width,background-color] duration-300 ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-2.5 bg-white/45 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
