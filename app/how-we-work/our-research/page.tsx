"use client";
import NetworkCard from "@/components/NetworkCard";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, researchData } from "@/constants/data";

export default function OurResearch() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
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
    </div>
  );
}
