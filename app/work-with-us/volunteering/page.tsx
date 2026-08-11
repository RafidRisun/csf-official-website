"use client";
import NewsCard from "@/components/NewsCard";
import OpeningCard from "@/components/OpeningCard";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData, openingData } from "@/constants/data";

export default function Volunteering() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="News & Stories" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {openingData.map((opening, index) => (
            <OpeningCard
              key={index}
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
