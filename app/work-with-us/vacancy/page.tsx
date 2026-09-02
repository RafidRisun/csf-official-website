"use client";

import OpeningCard from "@/components/OpeningCard";
import SectionWrapper from "@/components/SectionWrapper";
import { openingData } from "@/constants/data";

export default function Volunteering() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      {/* Volunteer Section */}
      <SectionWrapper title="Vacancy Announcement" backgroundColor="white">
        <div className="flex flex-col gap-6">
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg text-justify">
            Empowering children and lifting up marginalized families requires
            diverse talents and collective dedication. Explore our open
            volunteer positions below to see how you can contribute your unique
            skills to our clinical, research, or community teams.
          </p>
          <h2 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            Current Volunteer Opportunities
          </h2>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 w-full">
            {openingData.length > 0 ? (
              openingData.map((opening) => (
                <OpeningCard
                  key={opening.id}
                  id={opening.id}
                  title={opening.title}
                  location={opening.location}
                  type={opening.type}
                />
              ))
            ) : (
              <p className="col-span-full font-lato text-base text-gray-600">
                No current volunteer opportunities available at this time.
              </p>
            )}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
