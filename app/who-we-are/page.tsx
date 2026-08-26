"use client";

import Counter from "@/components/Counter";
import CountUpStat from "@/components/home/CountUpStat";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, partners } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";

const impactStats = [
  { number: 36094, description: "Eye Care Support Beneficiaries" },
  { number: 4870, description: "Children Registered under BCPR" },
  { number: 5412, description: "Received Rehabilitation Support" },
  { number: 4577, description: "Assistive Devices Enhancing Independence" },
  { number: 32373, description: "Communities Strengthened Through Training" },
];

const countries = [
  ["BD", "Bangladesh", "Programs & research"],
  ["NP", "Nepal", "Regional collaboration"],
  ["ID", "Indonesia", "Knowledge exchange"],
  ["AU", "Australia", "Research partnership"],
];

const peopleRoles = [
  ["01", "Public health", "Evidence that identifies unmet need"],
  ["02", "Clinical care", "Treatment close to communities"],
  ["03", "Local leadership", "Change that continues after we leave"],
];

export default function WhoWeAre() {
  return (
    <div className="flex w-full flex-col items-center overflow-hidden bg-white">
      <PageHeader
        imageUrl="/images/school.jpg"
        imagePosition="center 42%"
        title="Who We Are"
      />
      <section aria-label="Our approach" className="bg-white text-black">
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
            <p>
              Established in 2000, formerly as the Child Sight Foundation, CSF
              Global is an independent not-for-profit organization working
              toward a rights-based society for children with disabilities.
            </p>
            <p>
              We connect field-level healthcare with scientific research, family
              knowledge, and community participation. That combination helps us
              reach rural communities, respond to structural barriers, and turn
              local evidence into programs that can travel further.
            </p>
          </div>

          <div className="grid w-full lg:grid-cols-2">
            <div className="relative min-h-72 border-b border-black lg:min-h-[26rem] lg:border-b-0 lg:border-r">
              <Image
                src="/images/gallery/15.JPG"
                alt="A child receiving care with family support"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-primary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                Health • Rehabilitation
              </div>
            </div>
            <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                01 / Our Vision
              </p>
              <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
                A society designed for every child to participate.
              </h3>
              <p className="mt-5 font-lato text-base leading-8 text-black/70 sm:text-lg">
                We envision a rights-based, inclusive Bangladesh where evidence
                guides local and global planners and disability never limits a
                child&apos;s place in school, family life, or community.
              </p>
            </div>

            <div className="order-4 flex flex-col justify-center bg-white p-7 sm:p-10 lg:order-3 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                02 / Our Mission
              </p>
              <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
                Remove preventable barriers before they define a childhood.
              </h3>
              <p className="mt-5 font-lato text-base leading-8 text-black/70 sm:text-lg">
                We work to eliminate preventable causes of childhood impairment
                and expand access to quality health, rehabilitation, education,
                and social inclusion programs throughout Bangladesh.
              </p>
            </div>
            <div className="order-3 relative min-h-72 border-t border-black lg:order-4 lg:min-h-[26rem] lg:border-l lg:border-t-0">
              <Image
                src="/images/parents.jpg"
                alt="Parents and children participating together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-secondary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                Education • Participation
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper title="Our People" backgroundColor="grey">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          <div className="relative w-full min-h-80">
            <Image
              src="/images/gallery/6.jpg"
              alt="CSF Global team members in the field"
              fill
              sizes="(max-width: 1024px) 50vw, 32vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-8">
            <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
              Behind every statistic, research paper, and successful surgery is
              a team of public health professionals, researchers, mobile medical
              specialists, and community volunteers. Our people pair technical
              rigor with the patient work of earning trust.
            </p>

            <Link
              href="/who-we-are/our-people"
              className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit"
            >
              Meet our people →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Where We Work" backgroundColor="white">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <InteractiveMap />

          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Paragraph with improved leading and refined text color */}
              <p className="font-lato text-base sm:text-lg leading-relaxed text-gray-700">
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

              {/* Operating Countries Section */}
              <div className="space-y-3 pt-2">
                <h4 className="font-lato font-bold text-lg sm:text-xl text-secondary">
                  CSF Global is currently operating in:
                </h4>

                {/* Option A: Styled Grid with Custom Icons */}
                <ul className="grid grid-cols-2 gap-2.5 font-lato text-base sm:text-lg text-gray-800">
                  {["Bangladesh", "Nepal", "Indonesia", "Australia"].map(
                    (country) => (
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
              href="/who-we-are/where-we-work"
              className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-primary sm:w-fit"
            >
              Explore where we work →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our Key Milestones" backgroundColor="secondary">
        {/* Header Intro */}
        <div className="grid w-full gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="font-afacad text-5xl font-bold leading-none tracking-[-0.05em] text-primary sm:text-7xl">
              2000
              <span className="block text-white">→ Today</span>
            </p>
          </div>
          <p className="border-l border-white/30 pl-6 font-lato text-base leading-7 text-white/75 sm:text-lg sm:leading-9">
            CSF Global began by mapping childhood blindness across all 64
            districts of Bangladesh. Since then, we have grown from a pediatric
            eye-care initiative into an international leader in
            disability-inclusive development, research, rehabilitation, and
            community participation.
          </p>
        </div>

        {/* Interactive Vertical Timeline Roadmap */}
        <div className="relative my-8 w-full max-w-5xl mx-auto px-2">
          {/* Central Vertical Line (Left aligned on mobile, centered on md+) */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-primary/40 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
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
                    <div className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-white/10 sm:p-6">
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
            href="/who-we-are/our-history"
            className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary sm:w-fit"
          >
            Learn more about our history →
          </Link>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our Network" backgroundColor="white">
        <p className="max-w-3xl font-lato text-base leading-8 text-black/70 sm:text-lg">
          Our network connects clinical expertise, research institutions,
          disability organizations, and community programs so evidence and
          practical knowledge move in both directions.
        </p>

        <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {networksData.slice(0, 4).map((network) => (
            <div
              key={network.id}
              className="w-[82vw] min-w-[280px] shrink-0 snap-start md:w-full md:min-w-0"
            >
              <NetworkCard
                id={network.id}
                title={network.title}
                description={network.description}
              />
            </div>
          ))}
        </div>

        <Link
          href="/who-we-are/our-network"
          className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit sm:self-end"
        >
          See all networks →
        </Link>
      </SectionWrapper>

      <SectionWrapper title="Our Partners" backgroundColor="grey">
        <p className="font-lato text-base leading-8 text-black/65 sm:text-lg max-w-3xl">
          We work with academic, humanitarian, clinical, and disability-led
          organizations that share our commitment to rigorous evidence and
          lasting inclusion.
        </p>

        <div className="flex w-full flex-wrap gap-px border border-black/15 bg-black/15">
          {partners.map((partner, index) => (
            <div
              key={partner}
              className="flex min-h-36 min-w-[140px] flex-1 basis-1/2 items-center justify-center bg-white p-6 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
            >
              <Image
                src={partner}
                alt={`Partner organization ${index + 1}`}
                width={220}
                height={130}
                className="max-h-24 w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}

interface Milestone {
  period: string;
  points: string[];
}

const milestones: Milestone[] = [
  {
    period: "2000-02",
    points: [
      "Registered with Ministry of Social Welfare",
      "Launched Bangladesh Childhood Blindness Study",
    ],
  },
  {
    period: "2003-05",
    points: [
      "Registered with NGO Affairs Bureau",
      "Innovated Key Informant Methodology (KIM)",
      "Established Child Disability Network in Bangladesh",
    ],
  },
  {
    period: "2006-08",
    points: [
      "Established Wahida & Matin Memorial CSF Eye Hospital",
      "Expanded services and research to all cause disability",
    ],
  },
  {
    period: "2009-11",
    points: [
      "Conducted ground breaking research into childhood disability",
      "Provision of Int. training on the KIM",
    ],
  },
  {
    period: "2012-14",
    points: [
      'Opened "Shishu Shorgo" Therapy Centre',
      "Initiated Inclusive Children Club",
      "Established CSF Australia",
      "Expanded research activities in Indonesia",
    ],
  },
  {
    period: "2015-17",
    points: [
      "Established Bangladesh Cerebral Palsy Register (BCPR)",
      "Established Assistive Device Centre (ADC)",
      "Opened 6 EI Centres",
      "Established CSF Nepal",
    ],
  },
  {
    period: "2018-20",
    points: [
      "Research on Early Detection",
      "Started Support CP Program Initiated",
      "Established 5 Vision Centres (Dristi Kendro) in Northern region of Bangladesh",
    ],
  },
  {
    period: "2021-23",
    points: [
      "Conducted SMART-CP Trial",
      'Established "Shishu Shorgo" special school',
      "Started Ability Club & vocational training for adolescents and young adults with disabilities",
    ],
  },
  {
    period: "2024-26",
    points: [
      "Established multipurpose Centre for Integrated services",
      "Started CP Nutrition Trial",
      "GLMCPR Regional Hub Initiated",
      "Orthosis production initiated at ADC",
    ],
  },
];
