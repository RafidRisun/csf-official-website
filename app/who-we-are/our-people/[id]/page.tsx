"use client";
import InteractiveBangladeshMap from "@/components/InteractiveBangladeshMap";
import InteractiveMap from "@/components/InteractiveMap";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData, peopleData } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Profile() {
  const id = useParams().id;
  const router = useRouter();
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Our People" backgroundColor="white">
        <div className="flex w-full gap-4">
          {peopleData.find((person) => person.id.toString() === id) ? (
            <div className="flex gap-4 w-full">
              <div className="flex flex-col gap-4 w-1/2">
                <Image
                  src={
                    peopleData.find((person) => person.id.toString() === id)
                      ?.image || "/placeholder.jpg"
                  }
                  alt={
                    peopleData.find((person) => person.id.toString() === id)
                      ?.name || "Profile Image"
                  }
                  width={300}
                  height={300}
                  className="object-cover w-full h-150"
                />
              </div>
              <div className="flex flex-col gap-4 w-1/2">
                <h1 className="text-4xl font-afacad font-bold text-primary">
                  {peopleData.find((person) => person.id.toString() === id)
                    ?.name || "Name Not Found"}
                </h1>
                <h2 className="text-2xl font-lato font-medium text-black">
                  {peopleData.find((person) => person.id.toString() === id)
                    ?.position || "Position Not Found"}
                </h2>
                <p className="text-lg font-lato font-normal text-black whitespace-pre-line text-justify">
                  {peopleData.find((person) => person.id.toString() === id)
                    ?.description || "Bio Not Found"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center w-full h-96">
              <p className="text-lg text-gray-500">Profile not found</p>
            </div>
          )}
        </div>
        <button
          onClick={() => router.back()}
          className="px-4 py-2 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300"
        >
          Return
        </button>
      </SectionWrapper>
    </div>
  );
}
