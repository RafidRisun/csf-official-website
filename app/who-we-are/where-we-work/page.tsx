"use client";

import InteractiveBangladeshMap from "@/components/InteractiveBangladeshMap";
import InteractiveMap from "@/components/InteractiveMap";
import SectionWrapper from "@/components/SectionWrapper";

export default function WhereWeWork() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      {/* Global Presence Section */}
      <SectionWrapper title="Where We Work" backgroundColor="white">
        <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
          <div className="w-full lg:w-1/2">
            <InteractiveMap />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <p className="font-lato text-justify text-base sm:text-lg leading-relaxed">
                CSF Global operates an internationally recognized,
                evidence-based network dedicated to eliminating preventable
                childhood disabilities and fostering rights-based inclusion.
                Bridging the gap between cutting-edge scientific research and
                grassroots community mobilization, the organization develops
                globally endorsed manuals, pioneers cost-effective early
                detection methods like the Key Informant Method (KIM), and
                delivers integrated health, rehabilitation, and livelihood
                services designed to empower marginalized children and their
                families.
              </p>
              <div className="flex flex-col gap-3">
                <span className="font-lato font-bold text-lg sm:text-xl">
                  CSF Global is currently operating in:
                </span>
                <ul className="list-disc list-inside font-lato text-base sm:text-lg space-y-1">
                  <li>Bangladesh</li>
                  <li>Nepal</li>
                  <li>Indonesia</li>
                  <li>Australia</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Bangladesh Projects Section */}
      <SectionWrapper
        title="Ongoing Projects in Bangladesh"
        backgroundColor="white"
      >
        <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
          <div className="w-full lg:w-1/2">
            <InteractiveBangladeshMap />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-6">
            {/* Eye Care Program List */}
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-3 bg-black text-white font-lato font-bold text-base sm:text-lg">
                Eye Care Program
              </div>
              <ul className="font-lato px-2 sm:px-4 list-disc list-inside flex flex-col gap-2 text-sm sm:text-base">
                <li>
                  <span className="font-bold">Shirajganj:</span> All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Bogra:</span> All sub-districts
                </li>
                <li>
                  <span className="font-bold">Pabna:</span> All sub-districts
                </li>
                <li>
                  <span className="font-bold">Rajshahi:</span> Rajshahi City
                  Corporation and Bagmara
                </li>
                <li>
                  <span className="font-bold">Naogaon:</span> Naogaon Sadar and
                  Mohadebpur
                </li>
                <li>
                  <span className="font-bold">Tangail:</span> Bhuapur
                </li>
                <li>
                  <span className="font-bold">Patuakhali:</span> All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Barguna:</span> All sub-districts
                </li>
              </ul>
            </div>

            {/* Cerebral Palsy Program List */}
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-3 bg-black text-white font-lato font-bold text-base sm:text-lg">
                Cerebral Palsy Program
              </div>
              <ul className="font-lato px-2 sm:px-4 list-disc list-inside flex flex-col gap-2 text-sm sm:text-base">
                <li>
                  <span className="font-bold">Shirajganj:</span> All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Bogra:</span> All sub-districts
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
