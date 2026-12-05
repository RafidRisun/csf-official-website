"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SlideShow() {
  const site = useSiteContent();
  const copy = site.components_SlideShow;
  const slideImages = site.slideImages.items;

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slideImages.length < 2) return;
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 6000);

    return () => {
      window.clearInterval(interval);
    };
  }, [slideImages.length]);

  return (
    <section
      aria-label={copy.aria_label_CSF_Global_introduction}
      className="relative isolate flex min-h-[600px] w-full items-center overflow-hidden bg-black sm:min-h-[640px] lg:h-[calc(100svh-117px)] lg:min-h-[620px] lg:max-h-[780px]"
    >
      {slideImages.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={`absolute inset-0 -z-20 object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.90)_0%,rgba(0,0,0,0.70)_30%,rgba(0,0,0,0)_60%),linear-gradient(0deg,rgba(0,0,0,0.55)_0%,transparent_45%)]" />

      <div className="mx-auto flex w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-4">
        <div className="max-w-5xl">
          <h1 className="font-roboto text-[4.75rem] font-bold leading-[0.72] tracking-[-0.065em] sm:text-[6.5rem] md:text-[7.5rem] lg:text-[8.75rem]">
            <span className="block text-primary lg:inline">
              {copy.text_CSF}
            </span>
            <span className="block text-white lg:ml-6 lg:inline">
              {copy.text_Global}
            </span>
          </h1>

          <p className="mt-8 border-y border-white/25 py-3 font-afacad text-2xl font-bold leading-tight text-white sm:mt-9 sm:py-4 sm:text-3xl lg:max-w-4xl lg:text-4xl">
            {copy.text_Enabling_Children_}{" "}
            <span className="text-primary">{copy.text_Empowering_People_}</span>
          </p>
          <p className="mt-5 max-w-2xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            {copy.text_Working_with_families_and_communities_to}
          </p>

          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9">
            <Link
              href={copy.href__what_we_do_our_services}
              className="bg-primary px-7 py-4 text-center font-lato text-sm font-regular uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary"
            >
              {copy.text_Explore_our_work__}
            </Link>
            <Link
              href={copy.href__donate}
              className="border border-white bg-black/70 px-7 py-4 text-center font-lato text-sm font-regular uppercase tracking-[0.14em] text-white transition-colors hover:border-primary hover:bg-primary"
            >
              {copy.text_Support_a_child}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-5 flex items-center gap-2 sm:bottom-8 sm:right-8 lg:right-[max(1rem,calc((100vw-80rem)/2))]">
        {/* <span className="mr-2 font-lato text-xs font-light tracking-[0.15em] text-white/65">
          {String(currentSlide + 1).padStart(2, "0")} /{" "}
          {String(slideImages.length).padStart(2, "0")}
        </span> */}
        {slideImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={formatContent(copy.template_Show_slide__value0_, {
              value0: index + 1,
            })}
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
