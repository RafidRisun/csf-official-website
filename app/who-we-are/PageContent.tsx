"use client";
import PartnerLogos from "@/components/PartnerLogos";
import { useSiteContent } from "@/sanity/lib/provider";

import CountUpStat from "@/components/home/CountUpStat";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";

import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Handshake,
  Microscope,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

const principleIcons = new Map<string, LucideIcon>([
  ["accessibility", Accessibility],
  ["handshake", Handshake],
  ["microscope", Microscope],
  ["scale", Scale],
  ["shield-check", ShieldCheck],
  ["users", Users],
]);

function PrincipleCards({
  id,
  title,
  cards,
  linkLabel,
}: {
  id: string;
  title: string;
  cards: { title: string; description: string; icon: string; href?: string }[];
  linkLabel?: string;
}) {
  if (!title || !cards.length) return null;

  return (
    <section aria-labelledby={id}>
      <h2
        id={id}
        className="mb-4 font-afacad text-3xl font-bold text-secondary sm:text-4xl"
      >
        {title}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ title, description, icon, href }) => {
          const Icon = principleIcons.get(icon);
          return (
            <li
              key={title}
              className="rounded-lg border border-black/10 bg-black/[0.02] p-5"
            >
              {Icon && (
                <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
              )}
              <h3 className="font-afacad text-xl font-bold text-secondary">
                {title}
              </h3>
              <p className="mt-1 font-lato text-sm leading-6 text-black/70">
                {description}
              </p>
              {href && linkLabel && (
                <Link
                  href={href}
                  className="mt-3 inline-flex items-center gap-1 font-lato text-sm font-bold text-secondary underline underline-offset-4 hover:text-primary"
                >
                  {linkLabel}
                  <span className="sr-only"> {title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function WhoWeAre() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_page;
  const principles = site.app_who_we_are_frameworks_and_values;
  const partners = site.partners.items;
  const milestones = site.milestones.items;
  const networksData = site.networks.items;
  const impactStats = copy.impactStats;

  return (
    <div className="flex w-full flex-col items-center overflow-hidden bg-white">
      <PageHeader
        imageUrl={copy.imageUrl__images_school_jpg}
        imagePosition="center 42%"
        title={copy.title_Who_We_Are}
      />
      <section
        aria-label={copy.aria_label_Our_approach}
        className="bg-white text-black"
      >
        <div className="mx-auto my-5 grid w-full max-w-7xl grid-cols-2 px-4 sm:grid-cols-5 sm:px-6 lg:px-4">
          {impactStats.map(({ number, description }) => (
            <CountUpStat
              key={number}
              number={number}
              description={description}
            />
          ))}
        </div>
      </section>
      <section className="w-full bg-white py-14 sm:py-20 lg:py-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-4">
          <div className="grid gap-5 border-l-4 border-primary pl-6 font-lato text-base text-justify leading-8 text-black/70 sm:text-lg sm:leading-9">
            <p>{copy.text_Established_in_2000__formerly_as_the_Chi}</p>
            <p>{copy.text_We_connect_field_level_healthcare_with_s}</p>
          </div>

          <PrincipleCards
            id="frameworks-heading"
            title={principles.title_Frameworks}
            cards={principles.frameworks}
            linkLabel={principles.text_Learn_More}
          />

          <div className="grid w-full lg:grid-cols-2">
            <div className="relative min-h-72 border-b border-black lg:min-h-[26rem] lg:border-b-0 lg:border-r">
              <Image
                src={copy.src__images_gallery_15_JPG}
                alt={copy.alt_A_child_receiving_care_with_family_}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-primary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                {copy.text_Health___Rehabilitation}
              </div>
            </div>
            <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {copy.text_01___Our_Vision}
              </p>
              <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
                {copy.text_A_society_designed_for_every_child_to_pa}
              </h3>
              <p className="mt-5 whitespace-pre-line font-lato text-base leading-8 text-black/70 sm:text-lg">
                {copy.text_We_envision_a_rights_based__inclusive_Ba}
              </p>
            </div>

            <div className="order-4 flex flex-col justify-center bg-white p-7 sm:p-10 lg:order-3 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {copy.text_02___Our_Mission}
              </p>
              <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
                {copy.text_Remove_preventable_barriers_before_they_}
              </h3>
              <p className="mt-5 whitespace-pre-line font-lato text-base leading-8 text-black/70 sm:text-lg">
                {copy.text_We_work_to_eliminate_preventable_causes_}
              </p>
            </div>
            <div className="order-3 relative min-h-72 border-t border-black lg:order-4 lg:min-h-[26rem] lg:border-l lg:border-t-0">
              <Image
                src={copy.src__images_parents_jpg}
                alt={copy.alt_Parents_and_children_participating_}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-secondary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                {copy.text_Education___Participation}
              </div>
            </div>
          </div>

          <PrincipleCards
            id="values-heading"
            title={principles.title_Our_Values}
            cards={principles.values}
          />
        </div>
      </section>

      <SectionWrapper title={copy.title_Where_We_Work} backgroundColor="white">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <InteractiveMap />

          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Paragraph with improved leading and refined text color */}
              <p className="font-lato text-base sm:text-lg leading-relaxed text-gray-700">
                {copy.text_CSF_Global_operates_an_internationally_r}
              </p>

              {/* Operating Countries Section */}
              <div className="space-y-3 pt-2">
                <h4 className="font-lato font-bold text-lg sm:text-xl text-secondary">
                  {copy.text_CSF_Global_is_currently_operating_in_}
                </h4>

                {/* Option A: Styled Grid with Custom Icons */}
                <ul className="grid grid-cols-2 gap-2.5 font-lato text-base sm:text-lg text-gray-800">
                  {site.components_InteractiveMap.countries.map(
                    ({ label: country }) => (
                      <li key={country} className="flex items-center gap-2.5">
                        <span className="flex h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                        <span className="font-medium">{country}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>

            <Link
              href={copy.href__who_we_are_where_we_work}
              className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-primary sm:w-fit"
            >
              {copy.text_Explore_where_we_work__}
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title={copy.title_Our_Key_Milestones}
        backgroundColor="secondary"
        compact
      >
        {/* Header Intro */}
        <div className="grid w-full gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="font-afacad text-5xl font-bold leading-none tracking-[-0.05em] text-primary sm:text-7xl">
              {copy.text_2000}
              <span className="block text-white">{copy.text___Today}</span>
            </p>
          </div>
          <p className="border-l border-white/30 pl-6 font-lato text-base leading-7 text-white/75 sm:text-lg sm:leading-9">
            {copy.text_CSF_Global_began_by_mapping_childhood_bl}
          </p>
        </div>

        {/* Interactive Vertical Timeline Roadmap */}
        <div className="relative mx-auto w-full max-w-5xl px-2">
          {/* Central Vertical Line (Left aligned on mobile, centered on md+) */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-primary/40 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-4">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.period}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 top-1.5 z-10 -translate-x-1/2 rounded-full border-4 border-secondary bg-primary p-1.5 md:left-1/2">
                    <div className="h-2.5 w-2.5 rounded-full bg-white" />
                  </div>

                  {/* Content Box */}
                  <div className="ml-10 w-[calc(100%-2.5rem)] md:ml-0 md:w-1/2 md:px-8">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-white/10 sm:p-5">
                      <span className="inline-block rounded-md bg-primary px-3 py-1 font-afacad text-sm font-bold tracking-wider text-white">
                        {item.period}
                      </span>
                      <ul className="mt-3 space-y-2 font-lato text-sm text-white/85 sm:text-base">
                        {item.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-start">
          <Link
            href={copy.href__who_we_are_our_history}
            className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary sm:w-fit"
          >
            {copy.text_Learn_more_about_our_history__}
          </Link>
        </div>
      </SectionWrapper>

      <SectionWrapper title={copy.title_Our_People} backgroundColor="grey">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          <div className="relative w-full min-h-80">
            <Image
              src={copy.src__images_gallery_6_jpg}
              alt={copy.alt_CSF_Global_team_members_in_the_fiel}
              fill
              sizes="(max-width: 1024px) 50vw, 32vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-8">
            <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
              {copy.text_Behind_every_statistic__research_paper__}
            </p>

            <Link
              href={copy.href__who_we_are_our_people}
              className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit"
            >
              {copy.text_Meet_our_people__}
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title={copy.title_Our_Network} backgroundColor="white">
        <p className="max-w-3xl font-lato text-base leading-8 text-black/70 sm:text-lg">
          {copy.text_Our_network_connects_clinical_expertise_}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2 w-full items-stretch">
          {networksData.slice(0, 4).map((service) => (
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

        <Link
          href={copy.href__who_we_are_our_network}
          className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit sm:self-end"
        >
          {copy.text_See_all_networks__}
        </Link>
      </SectionWrapper>

      <SectionWrapper title={copy.title_Our_Partners} backgroundColor="grey">
        <p className="font-lato text-base leading-8 text-black/65 sm:text-lg max-w-3xl">
          {copy.text_We_work_with_academic__humanitarian__cli}
        </p>

        <PartnerLogos
          partners={partners}
          fallbackLabel={copy.template_Partner_organization__value0_}
        />
      </SectionWrapper>
    </div>
  );
}
