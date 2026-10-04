"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import OpeningCard from "@/components/OpeningCard";
import SectionWrapper from "@/components/SectionWrapper";

export default function Volunteering() {
  const site = useSiteContent();
  const copy = site.app_work_with_us_vacancy_page;
  const openingData = site.openingData.items;

  return (
    <div className="flex flex-col items-center w-full bg-white">
      {/* Volunteer Section */}
      <SectionWrapper
        title={copy.title_Vacancy_Announcement}
        backgroundColor="white"
      >
        <div className="flex flex-col gap-6">
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg text-justify">
            {copy.text_Empowering_children_and_lifting_up_margi}
          </p>
          <h2 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            {copy.text_Current_Volunteer_Opportunities}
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
                {copy.text_No_current_volunteer_opportunities_avail}
              </p>
            )}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
