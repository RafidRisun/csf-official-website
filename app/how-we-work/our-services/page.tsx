"use client";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import { newsData, servicesData } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function OurServices() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Our Services" backgroundColor="white">
        <div className="grid grid-cols-4 gap-2 w-full">
          {servicesData.map((service, index) => (
            <ServicesCard
              id={service.id}
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
