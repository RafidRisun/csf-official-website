"use client";
import { slideImages } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function SlideShow() {
  const [windowHeight, setWindowHeight] = useState(
    typeof window !== "undefined" ? window.innerHeight : 800,
  );
  const [windowWidth, setWindowWidth] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      setWindowHeight(window.innerHeight);
    };

    const updateWidth = () => {
      setWindowWidth(window.innerWidth);
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    updateWidth();
    window.addEventListener("resize", updateWidth);

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 10000);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("resize", updateWidth);
    };
  }, []);
  const heroHeight = Math.max(windowHeight - 120, 400); // Ensure a minimum height of 400px

  return (
    <div className="relative w-full overflow-hidden bg-black min-h-100 h-[calc(100vh-120px)]">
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
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col gap-8 w-full h-full max-w-7xl items-start justify-center z-10">
        <div className="flex flex-col items-start justify-center gap-8 p-8">
          <div className="relative w-full">
            <h1 className="relative text-9xl font-roboto font-bold text-white z-10">
              CSF Global
            </h1>
            <h1 className="absolute top-1 left-1 text-9xl font-roboto font-bold text-black z-0">
              CSF Global
            </h1>
          </div>
          <h2 className="text-5xl font-lato font-normal text-white ml-3">
            <span className="text-primary">Enabling Children,</span> Empowering
            People
          </h2>
          <div className="flex gap-2 ml-4">
            <Link
              href="/services"
              className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
            >
              Services
            </Link>
            <Link
              href="/donate"
              className="px-6 py-3 bg-black text-white font-normal text-lg hover:bg-primary transition-colors duration-300"
            >
              Donate
            </Link>
          </div>
        </div>
      </div>
      {/* SVG Here */}
      <Image
        src="/svg/wave-white.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="absolute bottom-0 left-0 w-full h-auto object-contain z-40"
      />
    </div>
  );
}
