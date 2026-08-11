"use client";
import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import DonateListItem from "@/components/DonateListItem";
import NewsCard from "@/components/NewsCard";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  donateItems,
  networksData,
  newsData,
  openingData,
  partners,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Resources() {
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
    <div className="flex flex-col items-center w-full bg-white">
      <PageHeader imageUrl="/images/wheelchair.jpg" title="Resources" />
      <SectionWrapper title="Our Research" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {researchData.map((research, index) => (
            <ResearchCard
              key={index}
              id={research.id}
              image={research.image}
              title={research.title}
              description={research.description}
            />
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper title="Other Resources" backgroundColor="white">
        <div>
          <ul className="list-disc list-inside text-lg font-lato font-normal text-justify leading-10 text-black">
            <li>
              <Link
                href="https://www.cbm.org/"
                target="_blank"
                className="text-primary hover:underline"
              >
                Brochure
              </Link>
            </li>
            <li>
              <Link
                href="https://www.cbm.org/"
                target="_blank"
                className="text-primary hover:underline"
              >
                Internship Application Form
              </Link>
            </li>
          </ul>
        </div>
      </SectionWrapper>
    </div>
  );
}
