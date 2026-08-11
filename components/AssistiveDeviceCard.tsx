import Image from "next/image";
import React from "react";

export default function AssistiveDeviceCard({
  id,
  image,
  title,
  description,
}: {
  id: number;
  image: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group w-full flex flex-col gap-4">
      <div className="w-full h-90 relative">
        <Image
          src={image}
          alt="Pediatric Standing Frame"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col gap-2 px-4 py-2 items-start justify-center">
        <h3 className="text-xl font-lato font-bold text-black">{title}</h3>
        <p className="font-lato font-normal text-justify text-black">
          {description}
        </p>
      </div>
    </div>
  );
}
