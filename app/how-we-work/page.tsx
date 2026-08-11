"use client";
import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  networksData,
  newsData,
  partners,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function HowWeWork() {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      setWindowWidth(window.innerWidth);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full bg-white">
      <PageHeader imageUrl="/images/group-therapy.jpg" title="How We Work" />
      <div className="flex flex-col items-center justify-center gap-8 py-16 max-w-7xl w-full text-black">
        <p className="text-lg font-lato text-justify">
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
      <Image
        src="/svg/wave-grey.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Our Services" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {servicesData.map((service, index) => (
            <ServicesCard
              id={service.id}
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper title="News & Stories" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {newsData.slice(0, 4).map((news, index) => (
            <NewsCard
              key={index}
              id={news.id}
              image={news.image}
              date={news.date}
              title={news.title}
            />
          ))}
        </div>
        <div className="flex w-full items-center justify-end">
          <Link
            href="/how-we-work/news-stories"
            className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
          >
            View All News
          </Link>
        </div>
      </SectionWrapper>
      <div className="flex w-full items-center justify-center relative bg-black">
        <Image
          src="/images/momandson.jpg"
          alt="slide-show-svg"
          fill
          className="w-full h-auto object-cover opacity-70 z-0"
        />
        <div className="flex flex-col items-start justify-start gap-8 py-16 max-w-7xl w-full text-black z-10">
          <h1 className="text-5xl font-afacad font-bold text-white">
            Our Approach
          </h1>
          <p className="text-lg font-lato font-bold text-justify text-white">
            Our Research identifies localized gaps and optimizes strategies like
            the Key Informant Method. This directly shapes how our Services
            deploy mobile camps to heal children. Once treated, these children
            achieve Community Inclusion in local schools and homes, creating a
            supportive ecosystem that yields new field data to restart and scale
            the cycle.
          </p>
        </div>
      </div>
      <div className="flex w-full relative items-center justify-center">
        <div className="flex flex-col items-start justify-start gap-8 py-16 max-w-7xl w-full text-black">
          <div className="grid grid-cols-2 gap-4 w-full mt-8">
            <div className="w-full h-80 relative">
              <Image
                src="/images/how-we-work/therapy.jpg"
                alt="Gallery Image 15"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full h-36 flex flex-col gap-4 px-14 py-34 items-start justify-center">
              <h2 className="text-4xl font-lato font-bold text-black">
                Service
              </h2>
              <p className="text-lg font-lato text-justify">
                We deliver immediate, life-changing clinical care directly to
                marginalized children in hard-to-reach areas—providing free
                specialized surgeries, mobile medical diagnostics, pediatric eye
                care, and assistive devices.
              </p>
            </div>
            <div className="w-full h-36 flex flex-col gap-4 px-14 py-34 items-start justify-center">
              <h2 className="text-4xl font-lato font-bold text-black">
                Community Inclusion
              </h2>
              <p className="text-lg font-lato text-justify">
                The children we treat are integrated back into society through
                inclusive education, parent self-help groups, and home-based
                therapy. Concurrently, we train thousands of local volunteers to
                champion disability rights and dismantle social stigma.
              </p>
            </div>
            <div className="w-full h-80 relative">
              <Image
                src="/images/how-we-work/social-inclusion.jpg"
                alt="Gallery Image 15"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full h-80 relative">
              <Image
                src="/images/how-we-work/research.jpg"
                alt="Gallery Image 15"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full h-36 flex flex-col gap-4 px-14 py-34 items-start justify-center">
              <h2 className="text-4xl font-lato font-bold text-black">
                Research
              </h2>
              <p className="text-lg font-lato text-justify">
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
      <Image
        src="/svg/wave-grey.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Our Research" backgroundColor="grey">
        <p className="text-lg font-lato text-justify">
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
        <div className="grid grid-cols-4 gap-2 w-full">
          {researchData.slice(0, 4).map((research, index) => (
            <ResearchCard
              key={index}
              id={research.id}
              image={research.image}
              title={research.title}
              description={research.description}
            />
          ))}
        </div>
        <div className="flex w-full items-center justify-end">
          <Link
            href="/how-we-work/our-research"
            className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
          >
            View All Research
          </Link>
        </div>
      </SectionWrapper>
      <Image
        src="/svg/wave-grey-flipped.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <Image
        src="/svg/wave-white.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Our Assistive Devices" backgroundColor="white">
        <div className="grid grid-cols-3 gap-2 w-full">
          {assistiveDevicesData.map((device, index) => (
            <AssistiveDeviceCard
              key={index}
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
