"use client";

import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import { researchData } from "@/constants/data";

export default function OurResearch() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      <SectionWrapper title="Our Research" backgroundColor="white">
        {/* Intro Section */}
        <div className="mb-10 grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              Pioneering Disability & Vision Research
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>
              At CSF Global, scientific research is at the core of everything we
              do. By bridging the gap between rigorous academic studies and
              grassroots community action, we develop practical, cost-effective
              methodologies to identify and support children with disabilities.
            </p>
            <p className="text-sm sm:text-base text-gray-600">
              From nationwide epidemiology studies and registry networks like
              the BCPR to rapid assessment frameworks like KIM, RAAB, and RARE,
              our research empowers policymakers, clinical workers, and
              international partners to build data-driven intervention programs.
            </p>
          </div>
        </div>

        {/* Research Cards Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {researchData.map((research) => (
            <ResearchCard
              key={research.id}
              id={research.id}
              image={research.image}
              title={research.title}
              description={research.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
