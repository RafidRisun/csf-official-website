"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function PageHeader({
  imageUrl,
  title,
}: {
  imageUrl: string;
  title: string;
}) {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      setWindowWidth(window.innerWidth);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);
  return (
    <div className="flex items-center justify-center w-full h-110 relative">
      <Image
        src={imageUrl || "/images/school.jpg"}
        alt="Header Image"
        fill
        className="object-cover z-0"
      />
      <div className="flex w-full max-w-7xl items-center justify-start">
        <h1 className="text-7xl font-afacad font-medium text-white z-10">
          {title || "Title"}
        </h1>
      </div>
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
