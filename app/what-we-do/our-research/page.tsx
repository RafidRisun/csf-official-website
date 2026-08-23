"use client";

import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { researchData } from "@/constants/data";

export default function OurResearch() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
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
    </div>
  );
}
