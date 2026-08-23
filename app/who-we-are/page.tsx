"use client";

import Counter from "@/components/Counter";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, partners } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";

const statsData = [
  {
    target: 5000,
    suffix: "+",
    label: "Children with CP registered",
  },
  {
    target: 1250,
    suffix: "+",
    label: "Families in rehabilitation training",
  },
  {
    target: 25000,
    suffix: "+",
    label: "Children screened",
  },
  {
    target: 100,
    suffix: "%",
    label: "Evidence-based programs",
  },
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
        eyebrow="About CSF Global"
        chapter="01"
        description="Research-led, community-rooted, and committed to disability inclusion since 2000."
        highlights={[
          "Independent since 2000",
          "Research into action",
          "Children & families first",
        ]}
      />

      <section className="w-full border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-4">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-4 font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
                Our identity
              </p>
              <h2 className="font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.035em] text-secondary sm:text-5xl lg:text-6xl">
                Evidence with a
                <span className="block text-primary">human purpose.</span>
              </h2>
            </div>
            <div className="grid gap-5 border-l-4 border-primary pl-6 font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
              <p>
                Established in 2000, formerly as the Child Sight Foundation,
                CSF Global is an independent not-for-profit organization working
                toward a rights-based society for children with disabilities.
              </p>
              <p>
                We connect field-level healthcare with scientific research,
                family knowledge, and community participation. That combination
                helps us reach rural communities, respond to structural barriers,
                and turn local evidence into programs that can travel further.
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 border-t-8 border-primary bg-secondary text-white lg:grid-cols-4">
            {statsData.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-40 flex-col justify-between border border-white/15 p-5 sm:min-h-44 sm:p-6"
              >
                <p className="font-afacad text-4xl font-bold tracking-[-0.04em] text-primary sm:text-5xl">
                  <Counter
                    end={stat.target}
                    suffix={stat.suffix}
                    duration={2200}
                  />
                </p>
                <p className="max-w-52 font-afacad text-xs font-bold uppercase leading-5 tracking-[0.1em] text-white/80 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid w-full border border-black bg-black lg:grid-cols-2">
            <div className="relative min-h-72 border-b border-black lg:min-h-[26rem] lg:border-b-0 lg:border-r">
              <Image
                src="/images/gallery/15.JPG"
                alt="A child receiving care with family support"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-primary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                Health • Rehabilitation • Education
              </div>
            </div>
            <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                01 / Our Mission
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

            <div className="order-4 flex flex-col justify-center bg-white p-7 sm:p-10 lg:order-3 lg:p-12">
              <p className="mb-5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                02 / Our Vision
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
            <div className="order-3 relative min-h-72 border-t border-black lg:order-4 lg:min-h-[26rem] lg:border-l lg:border-t-0">
              <Image
                src="/images/parents.jpg"
                alt="Parents and children participating together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-secondary px-5 py-3 font-afacad text-xs font-bold uppercase tracking-[0.16em] text-white">
                Rights • Dignity • Participation
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper
        title="The Hearts and Minds Behind Our Mission"
        backgroundColor="grey"
      >
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="grid min-h-[34rem] grid-cols-2 grid-rows-2 gap-2 border border-black bg-black p-2">
            <div className="relative row-span-2 min-h-80">
              <Image
                src="/images/gallery/6.jpg"
                alt="CSF Global team members in the field"
                fill
                sizes="(max-width: 1024px) 50vw, 32vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-40">
              <Image
                src="/images/people/staff/2.jpg"
                alt="A CSF Global staff member"
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-40">
              <Image
                src="/images/people/volunteer/1.jpg"
                alt="A CSF Global volunteer"
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
                Behind every statistic, research paper, and successful surgery
                is a team of public health professionals, researchers, mobile
                medical specialists, and community volunteers. Our people pair
                technical rigor with the patient work of earning trust.
              </p>
              <p className="mt-5 border-l-4 border-primary pl-5 font-afacad text-2xl font-bold leading-tight text-secondary sm:text-3xl">
                We do not simply work in communities—we build the work with them.
              </p>
            </div>

            <div className="divide-y divide-black/15 border-y border-black/15">
              {peopleRoles.map(([number, title, description]) => (
                <div key={number} className="grid grid-cols-[2.5rem_1fr] gap-4 py-4">
                  <span className="font-afacad text-sm font-bold text-primary">
                    {number}
                  </span>
                  <div>
                    <p className="font-afacad text-lg font-bold text-secondary">
                      {title}
                    </p>
                    <p className="font-lato text-sm text-black/60">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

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
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-14">
          <div className="flex min-h-[32rem] items-center border border-black/15 bg-[#f6f6f6] p-4 sm:p-6">
            <InteractiveMap />
          </div>
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Local depth. Regional reach.
              </p>
              <p className="mt-4 font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
                CSF Global combines population-based research with grassroots
                mobilization. We develop practical early-detection methods,
                internationally endorsed manuals, and integrated services that
                respond to the realities of children and families in
                low-resource settings.
              </p>
            </div>

            <div className="grid grid-cols-2 border border-black bg-black">
              {countries.map(([code, country, role]) => (
                <div key={code} className="min-h-32 border border-white/15 bg-secondary p-4 text-white sm:p-5">
                  <span className="font-afacad text-xs font-bold tracking-[0.18em] text-primary">
                    {code}
                  </span>
                  <p className="mt-4 font-afacad text-xl font-bold">{country}</p>
                  <p className="mt-1 font-lato text-xs text-white/60 sm:text-sm">
                    {role}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-l-8 border-secondary bg-primary p-5 text-white">
              <p className="font-afacad text-xl font-bold">One shared method</p>
              <p className="mt-1 font-lato text-sm leading-6 text-white/80">
                Listen locally, measure carefully, act with communities, and
                share what works.
              </p>
            </div>

            <Link
              href="/who-we-are/where-we-work"
              className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:w-fit"
            >
              Explore where we work →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our History" backgroundColor="secondary">
        <div className="grid w-full gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="font-afacad text-6xl font-bold leading-none tracking-[-0.05em] text-primary sm:text-7xl">
              2000
              <span className="block text-white">→ Today</span>
            </p>
          </div>
          <p className="border-l border-white/30 pl-6 font-lato text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
            CSF Global began by mapping childhood blindness across all 64
            districts of Bangladesh. Since then, we have grown from a pediatric
            eye-care initiative into an international leader in
            disability-inclusive development, research, rehabilitation, and
            community participation.
          </p>
        </div>

        <div className="w-full bg-white p-5 sm:p-8">
          <Image
            src="/svg/history.svg"
            alt="CSF Global history timeline"
            width={1000}
            height={500}
            className="mx-auto h-auto w-full max-w-5xl object-contain"
          />
        </div>

        <div className="grid w-full border border-white/20 sm:grid-cols-3">
          {[
            ["Foundation", "National childhood blindness research"],
            ["Expansion", "Cerebral palsy registration and therapy"],
            ["Today", "Integrated disability inclusion programs"],
          ].map(([year, milestone]) => (
            <div key={year} className="border border-white/15 p-5 text-white">
              <p className="font-afacad text-sm font-bold uppercase tracking-[0.16em] text-primary">
                {year}
              </p>
              <p className="mt-2 font-lato text-sm leading-6 text-white/70 sm:text-base">
                {milestone}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/who-we-are/our-history"
          className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary sm:w-fit"
        >
          Read our full history →
        </Link>
      </SectionWrapper>

      <SectionWrapper title="Our Network" backgroundColor="white">
        <div className="grid w-full gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <p className="max-w-3xl font-lato text-base leading-8 text-black/70 sm:text-lg">
            Our network connects clinical expertise, research institutions,
            disability organizations, and community programs so evidence and
            practical knowledge move in both directions.
          </p>
          <p className="border-l-4 border-primary pl-5 font-afacad text-2xl font-bold leading-tight text-secondary lg:justify-self-end">
            Better outcomes require connected systems.
          </p>
        </div>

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
        <div className="grid w-full gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
            Collaboration turns local learning into wider change.
          </p>
          <p className="font-lato text-base leading-8 text-black/65 sm:text-lg">
            We work with academic, humanitarian, clinical, and disability-led
            organizations that share our commitment to rigorous evidence and
            lasting inclusion.
          </p>
        </div>

        <div className="grid w-full grid-cols-2 border border-black/15 bg-black/15 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {partners.map((partner, index) => (
            <div
              key={partner}
              className="flex min-h-32 items-center justify-center border border-black/10 bg-white p-5"
            >
              <Image
                src={partner}
                alt={`Partner organization ${index + 1}`}
                width={150}
                height={90}
                className="max-h-16 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
