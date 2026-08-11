"use client";

import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { researchData } from "@/constants/data";
import Link from "next/link";

export default function Resources() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <PageHeader imageUrl="/images/wheelchair.jpg" title="Resources" />

      {/* Our Research Section */}
      <SectionWrapper title="Our Research" backgroundColor="grey">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full items-stretch">
          {researchData.map((research) => (
            <ResearchCard
              key={research.id}
              id={research.id}
              image={research.image}
              title={research.title}
              description={research.description}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Other Resources Section */}
      <SectionWrapper title="Other Resources" backgroundColor="white">
        <div className="w-full">
          <ul className="list-disc list-inside text-base sm:text-lg font-lato font-normal text-left sm:text-justify leading-loose sm:leading-10 text-black space-y-2">
            <li>
              <Link
                href="https://www.cbm.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline transition-colors duration-200"
              >
                Brochure
              </Link>
            </li>
            <li>
              <Link
                href="https://www.cbm.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline transition-colors duration-200"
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
