"use client";

import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import { servicesData } from "@/constants/data";

export default function OurServices() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper title="Our Services" backgroundColor="white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full items-stretch">
          {servicesData.map((service) => (
            <ServicesCard
              key={service.id}
              id={service.id}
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
