"use client";

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  donateItems,
  gallery,
  newsData,
  partners,
  servicesData,
  slideImages,
} from "@/constants/data";
import SlideShow from "@/components/SlideShow";
import CoresCard from "@/components/home/CoresCard";
import SectionWrapper from "@/components/SectionWrapper";
import Link from "next/link";
import ServicesCard from "@/components/ServicesCard";
import NewsCard from "@/components/NewsCard";
import DonateListItem from "@/components/DonateListItem";
import Footer from "@/components/Footer";

export default function Home() {
  const [windowHeight, setWindowHeight] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const updateHeightandWidth = () => {
      setWindowHeight(window.innerHeight);
      setWindowWidth(window.innerWidth);
    };

    updateHeightandWidth();
    window.addEventListener("resize", updateHeightandWidth);

    return () => {
      window.removeEventListener("resize", updateHeightandWidth);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-black overflow-x-hidden">
      <main className="flex w-full flex-col items-center justify-start bg-white pb-12 md:pb-20">
        <SlideShow />

        {/* Cores Section */}
        <div className="relative flex w-full items-center justify-center">
          <div className="flex w-full max-w-7xl flex-col items-start justify-start gap-8 py-10 text-black md:py-16 px-4 sm:px-6 lg:px-4">
            <h1 className="z-10 font-afacad text-2xl font-bold text-primary sm:text-4xl md:text-5xl">
              Together for Children, Together for Change
            </h1>

            {/* Core Cards Container */}
            <div className="z-10 flex w-full flex-1 flex-col gap-4">
              {/* Row 1 */}
              <div className="flex w-full flex-col gap-4 md:flex-row">
                <div className="relative h-64 w-full flex-1 md:h-auto">
                  <Image
                    src="/images/home/1.jpg"
                    alt="Mission"
                    fill
                    className="object-cover rounded-md md:rounded-none"
                  />
                </div>
                <CoresCard
                  type="Sevice"
                  title="Early Detection & Rehabilitation"
                  description="We pioneer the Key Informant Method (KIM) to identify childhood disabilities early, providing grassroots clinical care, therapy, and assistive devices to prevent avoidable impairments."
                />
                <CoresCard
                  type="Advocacy"
                  title="Inclusive Education & Advocacy"
                  description="Guided by the UNCRPD, we dismantle social barriers and champion inclusive education, focusing heavily on marginalized girls and children in remote rural areas."
                />
              </div>

              {/* Row 2 */}
              <div className="flex w-full flex-col gap-4 md:flex-row">
                <CoresCard
                  type="Reseach"
                  title="Pioneering Research & Evidence"
                  description="As a leading research institution, we translate field data into critical evidence to shape national policies and author internationally endorsed program manuals."
                />
                <CoresCard
                  type="Training and Learning"
                  title="Family & Community Empowerment"
                  description="We build resilient support networks by providing caregivers with livelihood support, establishing family self-help groups, and ensuring deep community participation."
                />
                <div className="relative h-64 w-full flex-1 md:h-auto">
                  <Image
                    src="/images/home/2.jpg"
                    alt="Mission"
                    fill
                    className="object-cover rounded-md md:rounded-none"
                  />
                </div>
              </div>
            </div>

            {/* Background Pattern Image */}
            <Image
              src="/images/home/background.png"
              alt="Mission"
              width={windowWidth || 1920}
              height={windowHeight * 0.5 || 500}
              className="absolute inset-0 z-0 h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Wave Red Divider */}
        <div className="hidden lg:block w-full overflow-hidden leading-none">
          <Image
            src="/svg/wave-red.svg"
            alt="divider"
            width={1920}
            height={120}
            priority
            className="block h-auto min-w-full w-full object-fill"
          />
        </div>

        {/* Vision Section */}
        <SectionWrapper title="A Vision of Inclusion" backgroundColor="primary">
          <p className="font-lato text-base font-light text-left md:text-justify leading-7 md:leading-10 text-white sm:text-lg">
            Established in 2000, CSF Global is deeply dedicated to building a
            rights-based, fully inclusive society where no child suffers from
            preventable or treatable disabilities. Guided by the UN Convention
            on the Rights of Persons with Disability, the organization bridges
            critical gaps in rural healthcare by pioneering community-based
            research and early intervention initiatives, such as the Key
            Informant Method. CSF Global works tirelessly alongside families,
            local volunteers, and international partners to ensure marginalized
            children—particularly girls and those living in extreme
            poverty—receive free, high-quality medical treatment, therapy,
            education, and the essential social support they need to participate
            equally in society.
          </p>
        </SectionWrapper>

        {/* Wave Red Flipped Divider */}
        <div className="w-full overflow-hidden leading-none hidden lg:block">
          <Image
            src="/svg/wave-red-flipped.svg"
            alt="divider"
            width={1920}
            height={120}
            priority
            className="block h-auto min-w-full w-full object-fill"
          />
        </div>

        {/* Our Services Section */}
        {/* <SectionWrapper title="Our Services" backgroundColor="grey">
          <div className="grid w-full grid-cols-2 gap-2 lg:grid-cols-4">
            {servicesData.map((service, index) => (
              <ServicesCard
                key={index}
                id={service.id}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </SectionWrapper> */}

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

        {/* Gallery Marquee Section */}
        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee gap-2">
            {[...gallery, ...gallery].map((src, index) => (
              <Image
                key={index}
                src={src}
                alt={`gallery ${index + 1}`}
                width={400}
                height={100}
                className="h-36 sm:h-44 md:h-50 flex-shrink-0 object-cover"
              />
            ))}
          </div>
        </div>

        {/* News & Stories Section */}
        {/* <SectionWrapper title="News & Stories" backgroundColor="grey">
          <div className="grid w-full grid-cols-2 gap-2 lg:grid-cols-4">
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
          <div className="flex w-full items-center justify-end pt-4">
            <Link
              href="/how-we-work/news-stories"
              className="bg-primary px-6 py-3 font-lato text-base font-normal text-white transition-colors duration-300 hover:bg-secondary sm:text-lg"
            >
              View All News
            </Link>
          </div>
        </SectionWrapper> */}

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

        {/* Wave Black Divider */}
        <div className="w-full overflow-hidden leading-none hidden lg:block">
          <Image
            src="/svg/wave-black.svg"
            alt="divider"
            width={1920}
            height={120}
            priority
            className="block h-auto min-w-full w-full object-fill"
          />
        </div>

        {/* Donate Section */}
        <SectionWrapper title="Donate" backgroundColor="secondary">
          <h3 className="font-lato text-xl font-bold text-white sm:text-2xl">
            Help Us Transform The Children’s Lives!
          </h3>
          <p className="font-lato text-base font-normal text-left md:text-justify leading-7 md:leading-10 text-white sm:text-lg">
            Every child deserves the chance to see, hear, learn, and move
            freely. Your donation directly funds life-changing medical
            interventions and essential assistive devices—from sight-restoring
            cataract surgeries and specialized wheelchairs to hearing aids,
            Braille books, and corrective eyeglasses. By donating today, you
            provide marginalized children with disabilities in Bangladesh the
            vital tools they need to break free from isolation, access
            education, and step into a barrier-free future.
          </p>

          <div className="flex w-full flex-col gap-6 lg:flex-row lg:gap-9">
            <Image
              src="/images/SlideShow/8.JPG"
              alt="donate"
              width={400}
              height={300}
              className="h-64 sm:h-80 lg:h-auto w-full lg:w-1/2 object-cover rounded-md lg:rounded-none"
            />
            <div className="flex w-full flex-col gap-4 lg:w-1/2">
              <h3 className="font-lato text-xl font-semibold text-white sm:text-2xl">
                How you can help
              </h3>
              <div className="flex flex-col gap-6">
                {donateItems.map((item, index) => (
                  <DonateListItem
                    url={item.url}
                    title={item.title}
                    description={item.description}
                    key={index}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full items-center justify-end pt-4">
            <Link
              href="/donate"
              className="bg-primary px-6 py-3 font-lato text-base font-normal text-white transition-colors duration-300 hover:bg-secondary sm:text-lg"
            >
              Donate
            </Link>
          </div>
        </SectionWrapper>

        {/* Wave Black Flipped Divider */}
        <div className="w-full overflow-hidden leading-none hidden lg:block">
          <Image
            src="/svg/wave-black-flipped.svg"
            alt="divider"
            width={1920}
            height={120}
            priority
            className="block h-auto min-w-full w-full object-fill"
          />
        </div>

        {/* Partners Section */}
        <SectionWrapper title="Our Partners" backgroundColor="white">
          <div className="mt-6 w-full overflow-hidden md:mt-10">
            <div className="flex w-max animate-marquee gap-2">
              {[...partners, ...partners].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt={`partner ${index + 1}`}
                  width={300}
                  height={100}
                  className="h-14 sm:h-16 md:h-20 flex-shrink-0 object-contain"
                />
              ))}
            </div>
          </div>
        </SectionWrapper>
      </main>
    </div>
  );
}
