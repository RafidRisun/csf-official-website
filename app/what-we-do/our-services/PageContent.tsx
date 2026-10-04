"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import ImpactIcon from "@/components/ImpactIcon";

export default function OurServices() {
  const site = useSiteContent();
  const copy = site.app_what_we_do_our_services_page;
  const servicesData = site.services.items;
  const impactStats = copy.impactStats;

  // Duplicate array for seamless endless scrolling loop
  const marqueeItems = [...impactStats, ...impactStats];

  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      {/* Intro Header Section */}
      <SectionWrapper title={copy.title_Our_Services} backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              {copy.text_Delivering_Sustainable_Care___Inclusive_}
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>{copy.text_Through_a_comprehensive__community_roote}</p>
            <p className="text-sm text-gray-600 sm:text-base">
              {copy.text_Beyond_direct_clinical_relief__CSF_Globa}
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Main Services Grid */}
      <SectionWrapper title="" backgroundColor="white">
        <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {servicesData.map((service) => (
            <ServicesCard
              key={service.id}
              id={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Infinite Scroll Marquee Banner */}
      <section
        aria-label={copy.aria_label_Our_impact_in_numbers}
        className="w-full overflow-hidden bg-white"
      >
        <div className="group flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
            {marqueeItems.map((stat, idx) => {
              return (
                <div
                  key={`${stat.description}-${idx}`}
                  className="flex min-w-[260px] items-center gap-3.5 rounded-lg bg-white p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <ImpactIcon name={stat.icon} className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-afacad text-2xl font-bold leading-none text-black">
                      {stat.count.toLocaleString("en-US")}
                      {copy.text__}
                    </span>
                    <span className="mt-1 font-lato text-xs font-medium leading-tight text-gray-600">
                      {stat.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
