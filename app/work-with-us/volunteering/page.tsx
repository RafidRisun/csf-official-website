"use client";

import OpeningCard from "@/components/OpeningCard";
import SectionWrapper from "@/components/SectionWrapper";
import { openingData } from "@/constants/data";

export default function Volunteering() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Volunteering Opportunities" backgroundColor="grey">
        {/* Responsive grid: 1 column on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {openingData.map((opening) => (
            <OpeningCard
              key={opening.id}
              id={opening.id}
              title={opening.title}
              location={opening.location}
              type={opening.type}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
