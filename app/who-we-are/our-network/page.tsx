"use client";

import NetworkCard from "@/components/NetworkCard";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData } from "@/constants/network";

export default function OurNetwork() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <SectionWrapper title="Our Network" backgroundColor="grey">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2 w-full items-stretch">
          {networksData.map((service) => (
            <NetworkCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              logo={service.logo}
              link={service.link}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
