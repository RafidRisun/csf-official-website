"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import NetworkCard from "@/components/NetworkCard";
import SectionWrapper from "@/components/SectionWrapper";

export default function OurNetwork() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_our_network_page;
  const networksData = site.networks.items;

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <SectionWrapper title={copy.title_Our_Network} backgroundColor="grey">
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
