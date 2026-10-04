"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ImpactIcon from "@/components/ImpactIcon";

export default function HowWeWork() {
  const site = useSiteContent();
  const impactStats = site.app_what_we_do_our_services_page.impactStats;
  const copy = site.app_what_we_do_page;
  const assistiveDevicesData = site.assistiveDevicesData.items;
  const newsData = site.news.items;
  const researchData = site.research.items;
  const servicesData = site.services.items;

  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="flex w-full flex-col items-center overflow-hidden bg-white">
      <PageHeader
        imageUrl={copy.imageUrl__images_group_therapy_jpg}
        imagePosition="center 52%"
        title={copy.title_What_We_Do}
      />

      <section className="w-full border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-4">
          <div className="border-l-4 border-primary pl-6">
            <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
              {copy.text_CSF_Global_uses_an_integrated__community}
            </p>
            <p className="mt-5 font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
              {copy.text_Clinical_care_is_only_one_part_of_the_wo}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label={copy.aria_label_Our_impact_in_numbers}
        className="w-full bg-white py-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-4">
          {/* Grid Container with Expandable Mask & Max-Height */}
          <div
            className={`relative transition-[max-height] duration-500 ease-in-out ${
              isExpanded
                ? "max-h-[2000px] [mask-image:none]"
                : "max-h-[170px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)] sm:max-h-[160px]"
            }`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {impactStats.map((stat) => {
                return (
                  <div
                    key={stat.description}
                    className="flex items-center gap-3.5 rounded-lg border border-gray-100 bg-gray-50/70 p-4 transition-colors hover:border-primary/20 hover:bg-white hover:shadow-sm cursor-default"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <ImpactIcon name={stat.icon} className="h-9 w-9" />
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

          {/* Show More / Show Less Toggle Button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] text-black shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>
                {isExpanded ? copy.text_Show_Less : copy.text_Show_All_Stats}
              </span>
              <svg
                viewBox="0 0 12 8"
                aria-hidden="true"
                className={`h-2.5 w-2.5 transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              >
                <path
                  d="M1 1.25 6 6.25l5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="relative isolate flex min-h-[36rem] w-full items-center overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-4">
        <Image
          src={copy.src__images_momandson_jpg}
          alt={copy.alt_A_mother_and_child_supported_by_CSF}
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center -scale-x-100"
        />
        <div className="absolute inset-0 -z-10 bg-black/40" />

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 text-white">
          <div className="max-w-4xl">
            <h2 className="mt-4 font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              {copy.text_A_continuous_cycle_of}
              <span className="block text-primary">
                {copy.text_learning_and_action_}
              </span>
            </h2>
            <p className="mt-6 max-w-3xl border-l-4 border-primary pl-5 font-lato text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
              {copy.text_Research_identifies_the_gap__Services_re}
            </p>
          </div>

          <div className="grid w-full bg-black/65 backdrop-blur-sm md:grid-cols-3">
            {copy.workCycle.map(({ label, action }, index) => (
              <div
                key={label}
                className="flex items-center justify-between p-5 sm:p-6"
              >
                <div>
                  <p className="font-afacad text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    {copy.text_0}
                    {index + 1}
                    {copy.text___2}
                    {action}
                  </p>
                  <p className="mt-2 font-afacad text-2xl font-bold">{label}</p>
                </div>
                <span
                  className="font-afacad text-3xl text-white/25"
                  aria-hidden="true"
                >
                  {index < 2 ? copy.text___3 : copy.text___4}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-4">
          {/* <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
                The three pillars
              </p>
              <h2 className="mt-3 font-afacad text-4xl font-bold tracking-[-0.035em] text-secondary sm:text-5xl">
                Different disciplines. One outcome.
              </h2>
            </div>
            <p className="border-l-4 border-primary pl-5 font-lato text-base leading-8 text-black/65 sm:text-lg">
              Every pillar strengthens the others, keeping the model practical,
              accountable, and rooted in real lives.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {approachPillars.map((pillar) => (
              <article key={pillar.number} className="flex h-full bg-white">
                <div className="relative min-h-64 w-1/2 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-0 top-0 bg-primary px-4 py-3 font-afacad text-sm font-bold text-white">
                    {pillar.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 flex-1 font-lato text-sm leading-7 text-black/65 sm:text-base">
                    {pillar.description}
                  </p>
                  <p className="mt-7 border-t border-black/15 pt-4 font-afacad text-xs font-bold uppercase tracking-[0.14em] text-primary">
                    {pillar.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      <SectionWrapper title={copy.title_Our_Services} backgroundColor="white">
        <div className="grid w-full gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <p className="max-w-3xl font-lato text-base leading-8 text-black/70 sm:text-lg">
            {copy.text_Our_services_form_a_continuum_from_early}
          </p>
          <p className="border-l-4 border-primary pl-5 font-afacad text-2xl font-bold leading-tight text-secondary lg:justify-self-end">
            {copy.text_Care_works_best_when_no_step_stands_alon}
          </p>
        </div>
        <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 pt-8">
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

      <section className="relative isolate flex min-h-[36rem] w-full items-center overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-4">
        <Image
          src={copy.src__images_gallery_3_jpg}
          alt={copy.alt_A_mother_and_child_supported_by_CSF}
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center -scale-x-100"
        />
        <div className="absolute inset-0 -z-10 bg-black/60" />

        {/* <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1 className="font-afacad text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Comprehensive Support for Children & Families
          </h1>
          <p className="mt-4 font-lato text-base text-gray-200 sm:text-lg">
            We deliver integrated healthcare, speech and physical therapy,
            special education, and grassroots community programs designed to
            empower individuals with disabilities across Bangladesh.
          </p>
        </div> */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="font-lato text-sm font-semibold uppercase tracking-wider text-primary sm:text-base">
            {copy.text_Making_an_Impact_Together}
          </span>
          <h2 className="mt-2 font-afacad text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {copy.text_Building_a_Inclusive_Future_for_Every_Ch}
          </h2>
          <p className="mt-4 max-w-2xl font-lato text-base text-gray-200 sm:text-lg md:text-xl">
            {copy.text_From_early_diagnosis_and_physical_therap}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={copy.href__stay_connected}
              className="rounded bg-primary px-6 py-3 font-lato text-base font-semibold text-white transition-colors duration-300 hover:bg-primary/90"
            >
              {copy.text_Partner_With_Us}
            </Link>
            <Link
              href={copy.href__donate}
              className="rounded border border-white/30 bg-white/10 px-6 py-3 font-lato text-base font-semibold text-white transition-colors duration-300 hover:bg-white/20"
            >
              {copy.text_Donate}
            </Link>
          </div>
        </div>
      </section>

      <SectionWrapper title={copy.title_Our_Research} backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
              {copy.text_Field_evidence_shapes_every_practical_de}
            </p>
          </div>
          <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
            {copy.text_Population_based_studies_and_clinical_in}
          </p>
        </div>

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

      <SectionWrapper title={copy.title_News___Stories} backgroundColor="white">
        <div className="flex w-full snap-x snap-mandatory gap-2 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {newsData.slice(0, 4).map((news) => (
            <div
              key={news.id}
              className="w-[82vw] min-w-[280px] shrink-0 snap-start md:w-full md:min-w-0"
            >
              <NewsCard {...news} />
            </div>
          ))}
        </div>

        <Link
          href={copy.href__what_we_do_news_stories}
          className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:w-fit sm:self-end"
        >
          {copy.text_See_all_news___stories__}
        </Link>
      </SectionWrapper>
      <SectionWrapper
        title={copy.title_Our_Assistive_Devices}
        backgroundColor="white"
      >
        <div className="grid w-full gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
            {copy.text_The_right_device_can_open_an_everyday_wo}
          </p>
          <p className="font-lato text-base leading-8 text-black/65 sm:text-lg">
            {copy.text_Devices_are_selected_around_the_child__t}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3">
          {assistiveDevicesData.map((device) => (
            <AssistiveDeviceCard key={device.id} {...device} />
          ))}
        </div>

        <Link
          href={copy.href__what_we_do_assistive_devices}
          className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:w-fit sm:self-end"
        >
          {copy.text_Explore_assistive_devices__}
        </Link>
      </SectionWrapper>
    </div>
  );
}
