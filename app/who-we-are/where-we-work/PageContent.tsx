"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import InteractiveBangladeshMap from "@/components/InteractiveBangladeshMap";
import InteractiveMap from "@/components/InteractiveMap";
import SectionWrapper from "@/components/SectionWrapper";

export default function WhereWeWork() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_where_we_work_page;

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      {/* Global Presence Section */}
      <SectionWrapper title={copy.title_Where_We_Work} backgroundColor="white">
        <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
          <div className="w-full lg:w-1/2">
            <InteractiveMap />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <p className="font-lato text-justify text-base sm:text-lg leading-relaxed">
                {copy.text_CSF_Global_operates_an_internationally_r}
              </p>
              <div className="flex flex-col gap-3">
                <span className="font-lato font-bold text-lg sm:text-xl">
                  {copy.text_CSF_Global_is_currently_operating_in_}
                </span>
                <ul className="list-disc list-inside font-lato text-base sm:text-lg space-y-1">
                  <li>{copy.text_Bangladesh}</li>
                  <li>{copy.text_Nepal}</li>
                  <li>{copy.text_Indonesia}</li>
                  <li>{copy.text_Australia}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Bangladesh Projects Section */}
      <SectionWrapper
        title={copy.title_Ongoing_Projects_in_Bangladesh}
        backgroundColor="grey"
      >
        <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
          <div className="w-full lg:w-1/2">
            <InteractiveBangladeshMap />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-6">
            {/* Eye Care Program List */}
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-3 bg-black text-white font-lato font-bold text-base sm:text-lg">
                {copy.text_Eye_Care_Program}
              </div>
              <ul className="font-lato px-2 sm:px-4 list-disc list-inside flex flex-col gap-2 text-sm sm:text-base">
                <li>
                  <span className="font-bold">{copy.text_Shirajganj_}</span>
                  {copy.text_All_sub_districts}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Bogra_}</span>
                  {copy.text_All_sub_districts}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Pabna_}</span>
                  {copy.text_All_sub_districts}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Rajshahi_}</span>
                  {copy.text_Rajshahi_City_Corporation_and_Bagmara}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Naogaon_}</span>
                  {copy.text_Naogaon_Sadar_and_Mohadebpur}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Tangail_}</span>
                  {copy.text_Bhuapur}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Patuakhali_}</span>
                  {copy.text_All_sub_districts}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Barguna_}</span>
                  {copy.text_All_sub_districts}
                </li>
              </ul>
            </div>

            {/* Cerebral Palsy Program List */}
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-3 bg-black text-white font-lato font-bold text-base sm:text-lg">
                {copy.text_Cerebral_Palsy_Program}
              </div>
              <ul className="font-lato px-2 sm:px-4 list-disc list-inside flex flex-col gap-2 text-sm sm:text-base">
                <li>
                  <span className="font-bold">{copy.text_Shirajganj_}</span>
                  {copy.text_All_sub_districts}
                </li>
                <li>
                  <span className="font-bold">{copy.text_Bogra_}</span>
                  {copy.text_All_sub_districts}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
