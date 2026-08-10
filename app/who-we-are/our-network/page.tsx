"use client";
import NetworkCard from "@/components/NetworkCard";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { researchData } from "@/constants/data";

export default function Resources() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Our Research" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {researchData.map((service, index) => (
            <NetworkCard
              key={index}
              url={service.url}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
