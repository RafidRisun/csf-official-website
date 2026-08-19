"use client";

import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  newsData,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";

export default function HowWeWork() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <PageHeader imageUrl="/images/group-therapy.jpg" title="How We Work" />

      {/* Intro Description */}
      <div className="flex flex-col items-center justify-center gap-8 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl w-full text-black">
        <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
          CSF Global implements an integrated, community-based approach to
          disability and child health across low- and middle-income countries.
          Using our pioneered Key Informant Method, our mobile medical teams
          detect, diagnose, and provide free treatments, surgeries, and
          assistive devices to children with visual and physical impairments in
          hard-to-reach rural areas. Beyond direct medical care, we operate
          specialized therapy centers, run the Bangladesh Cerebral Palsy
          Register, provide nutrition services, and champion inclusive education
          and advocacy to dismantle social barriers and empower families.
        </p>
      </div>

      {/* Wave Decorative Divider */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Our Services */}
      <SectionWrapper title="Our Services" backgroundColor="grey">
        {/* Horizontal scroll container on mobile, Grid on md+ screens */}
        <div className="flex overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-2 w-full pb-2 md:pb-0">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="w-[280px] min-w-[280px] snap-start flex-shrink-0 md:w-full md:min-w-0 md:flex-shrink"
            >
              <ServicesCard
                key={index}
                id={service.id}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* News & Stories */}
      <SectionWrapper title="News & Stories" backgroundColor="grey">
        <div className="flex flex-col gap-4 w-full">
          {/* Horizontal scroll container on mobile, Grid on md+ screens */}
          <div className="flex overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-2 w-full pb-2 md:pb-0">
            {newsData.slice(0, 4).map((news, index) => (
              <div
                key={news.id}
                className="w-[280px] min-w-[280px] snap-start flex-shrink-0 md:w-full md:min-w-0 md:flex-shrink"
              >
                <NewsCard
                  key={index}
                  id={news.id}
                  image={news.image}
                  date={news.date}
                  title={news.title}
                />
              </div>
            ))}
          </div>

          <div className="flex w-full items-center justify-end">
            <Link
              href="/how-we-work/news-stories"
              className="px-6 py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
            >
              See All News and Stories →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Our Approach Hero Banner */}
      <div className="flex w-full items-center justify-center relative bg-black px-4 sm:px-6 lg:px-4 py-16 sm:py-24">
        <Image
          src="/images/momandson.jpg"
          alt="Mother and child"
          fill
          className="object-cover opacity-70 z-0"
        />
        <div className="flex flex-col items-start justify-start gap-6 sm:gap-8 max-w-7xl w-full text-white z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-afacad font-bold">
            Our Approach
          </h2>
          <p className="text-base sm:text-lg font-lato font-bold text-left sm:text-justify leading-relaxed sm:leading-8 max-w-4xl">
            Our Research identifies localized gaps and optimizes strategies like
            the Key Informant Method. This directly shapes how our Services
            deploy mobile camps to heal children. Once treated, these children
            achieve Community Inclusion in local schools and homes, creating a
            supportive ecosystem that yields new field data to restart and scale
            the cycle.
          </p>
        </div>
      </div>

      {/* Pillar Feature Grid (Service, Inclusion, Research) */}
      <div className="flex w-full relative items-center justify-center px-4 sm:px-6 lg:px-4 py-10 sm:py-16">
        <div className="flex flex-col items-start justify-start max-w-7xl w-full text-black">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full">
            {/* Service Block */}
            <div className="w-full h-64 sm:h-80 relative rounded-sm overflow-hidden min-h-[260px]">
              <Image
                src="/images/how-we-work/therapy.jpg"
                alt="Therapy session"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full flex flex-col gap-3 p-6 sm:p-10 justify-center bg-accent/40 rounded-sm">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold text-black">
                Service
              </h3>
              <p className="text-sm sm:text-base font-lato text-left sm:text-justify leading-relaxed text-black/80">
                We deliver immediate, life-changing clinical care directly to
                marginalized children in hard-to-reach areas—providing free
                specialized surgeries, mobile medical diagnostics, pediatric eye
                care, and assistive devices.
              </p>
            </div>

            {/* Community Inclusion Block */}
            <div className="w-full flex flex-col gap-3 p-6 sm:p-10 justify-center bg-accent/40 rounded-sm order-4 md:order-3">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold text-black">
                Community Inclusion
              </h3>
              <p className="text-sm sm:text-base font-lato text-left sm:text-justify leading-relaxed text-black/80">
                The children we treat are integrated back into society through
                inclusive education, parent self-help groups, and home-based
                therapy. Concurrently, we train thousands of local volunteers to
                champion disability rights and dismantle social stigma.
              </p>
            </div>
            <div className="w-full h-64 sm:h-80 relative rounded-sm overflow-hidden min-h-[260px] order-3 md:order-4">
              <Image
                src="/images/how-we-work/social-inclusion.JPG"
                alt="Social inclusion activity"
                fill
                className="object-cover"
              />
            </div>

            {/* Research Block */}
            <div className="w-full h-64 sm:h-80 relative rounded-sm overflow-hidden min-h-[260px] order-5">
              <Image
                src="/images/how-we-work/research.jpg"
                alt="Research field work"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full flex flex-col gap-3 p-6 sm:p-10 justify-center bg-accent/40 rounded-sm order-6">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold text-black">
                Research
              </h3>
              <p className="text-sm sm:text-base font-lato text-left sm:text-justify leading-relaxed text-black/80">
                Immersed in these communities, we gather population-based data
                to pioneer groundbreaking studies, develop international
                guidelines, and manage surveillance tools like the national
                Cerebral Palsy Register. This evidence maps unmet needs and
                refines our methodologies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Our Research Section */}
      <SectionWrapper title="Our Research" backgroundColor="grey">
        <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8 mb-6 text-black/80">
          Driven directly by our pioneering field research and clinical
          insights, CSF Global develops and distributes specialized assistive
          devices engineered to enhance the daily functioning and independence
          of children with disabilities. Through extensive population-based
          studies and collaborative initiatives like the Cerebral Palsy and
          Visual Morbidity Study, we identify the exact structural, visual, and
          mobility challenges rural children face in low-resource environments.
          This critical evidence informs the tailored selection and
          dissemination of vital tools—including customized glasses, white
          canes, wheelchairs, supportive seating, and orthopedic shoes—ensuring
          that every piece of technology directly mitigates impairment,
          accelerates physical development, and empowers children to transition
          seamlessly into mainstream schools and active community life.
        </p>
        <div className="flex overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 w-full pb-2 md:pb-0">
          {researchData.slice(0, 4).map((research) => (
            <div
              key={research.id}
              className="w-[280px] min-w-[280px] snap-start flex-shrink-0 md:w-full md:min-w-0 md:flex-shrink"
            >
              <ResearchCard
                id={research.id}
                image={research.image}
                title={research.title}
                description={research.description}
              />
            </div>
          ))}
        </div>
        <div className="flex w-full items-center justify-end mt-4">
          <Link
            href="/how-we-work/our-research"
            className="px-5 sm:px-6 py-2.5 sm:py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
          >
            View All Research
          </Link>
        </div>
      </SectionWrapper>

      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey-flipped.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Our Assistive Devices */}
      <SectionWrapper title="Our Assistive Devices" backgroundColor="white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full items-stretch">
          {assistiveDevicesData.map((device) => (
            <AssistiveDeviceCard
              key={device.id}
              id={device.id}
              image={device.image}
              title={device.title}
              description={device.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
