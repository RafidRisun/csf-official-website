"use client";
import NetworkCard from "@/components/NetworkCard";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, researchData } from "@/constants/data";

export default function OurNetwork() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Our Network" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {networksData.map((service, index) => (
            <NetworkCard
              key={index}
              id={service.id}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
