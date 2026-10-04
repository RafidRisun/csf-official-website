"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";

export default function OurResearch() {
  const site = useSiteContent();
  const copy = site.app_what_we_do_our_research_page;
  const researchData = site.research.items;

  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      <SectionWrapper title={copy.title_Our_Research} backgroundColor="white">
        {/* Intro Section */}
        <div className="mb-10 grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              {copy.text_Pioneering_Disability___Vision_Research}
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>{copy.text_At_CSF_Global__scientific_research_is_at}</p>
            <p className="text-sm sm:text-base text-gray-600">
              {copy.text_From_nationwide_epidemiology_studies_and}
            </p>
          </div>
        </div>

        {/* Research Cards Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
          {researchData.map((research) => (
            <ResearchCard
              key={research.id}
              id={research.id}
              iconName={research.iconName}
              title={research.title}
              description={research.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
