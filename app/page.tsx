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
    <div className="flex flex-col items-center justify-center text-black">
      <Navbar />
      <main className="flex w-full flex-col items-center justify-start bg-white pb-20">
        <SlideShow />
        <div className="flex w-full relative items-center justify-center">
          <div className="flex flex-col items-start justify-start gap-8 py-16 max-w-7xl w-full text-black">
            <h1 className="text-5xl font-afacad font-bold text-primary z-10">
              Together for Children, Together for Change
            </h1>
            <div className="flex flex-col w-full gap-4 flex-1 z-10">
              <div className="flex gap-4 w-full">
                <div className="flex-1 h-90 relative">
                  <Image
                    src="/images/home/1.jpg"
                    alt="Mission"
                    fill
                    className="object-cover"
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
                  description="Guided by the UNCRPD, we dismantle social barriers and
                      champion inclusive education, focusing heavily on
                      marginalized girls and children in remote rural areas."
                />
              </div>
              <div className="flex gap-4 w-full">
                <CoresCard
                  type="Reseach"
                  title="Pioneering Research & Evidence"
                  description="As a leading research institution, we translate field data
                      into critical evidence to shape national policies and
                      author internationally endorsed program manuals."
                />
                <CoresCard
                  type="Training and Learning"
                  title="Family & Community Empowerment"
                  description="We build resilient support networks by providing
                      caregivers with livelihood support, establishing family
                      self-help groups, and ensuring deep community
                      participation."
                />
                <div className="flex-1 h-90 relative">
                  <Image
                    src="/images/home/2.jpg"
                    alt="Mission"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <Image
              src="/images/home/background.png"
              alt="Mission"
              width={windowWidth}
              height={windowHeight * 0.5}
              className="w-full h-auto object-cover absolute inset-0 z-0"
            />
          </div>
        </div>
        <Image
          src="/svg/wave-red.svg"
          alt="slide-show-svg"
          width={windowWidth}
          height={0}
          className="w-full h-auto object-contain"
        />
        <SectionWrapper title="A Vision of Inclusion" backgroundColor="primary">
          <p className="text-lg font-lato font-light text-justify leading-10 text-white">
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
        <Image
          src="/svg/wave-red-flipped.svg"
          alt="slide-show-svg"
          width={windowWidth}
          height={0}
          className="w-full h-auto object-contain"
        />
        <SectionWrapper title="Our Services" backgroundColor="grey">
          <div className="grid grid-cols-3 gap-2 w-full">
            {servicesData.map((service, index) => (
              <ServicesCard
                key={index}
                url={service.url}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </SectionWrapper>
        <div className="overflow-hidden w-full">
          <div className="flex gap-2 w-max animate-marquee">
            {[...gallery, ...gallery].map((src, index) => (
              <Image
                key={index}
                src={src}
                alt={`gallery ${index + 1}`}
                width={400}
                height={100}
                className="flex-shrink-0 h-50 object-cover"
              />
            ))}
          </div>
        </div>
        <SectionWrapper title="News & Stories" backgroundColor="grey">
          <div className="grid grid-cols-3 gap-2 w-full">
            {newsData.slice(0, 3).map((news, index) => (
              <NewsCard
                key={index}
                url={news.url}
                image={news.image}
                date={news.date}
                title={news.title}
              />
            ))}
          </div>
          <div className="flex w-full items-center justify-end">
            <Link
              href="/news"
              className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
            >
              View All News
            </Link>
          </div>
        </SectionWrapper>
        <Image
          src="/svg/wave-black.svg"
          alt="slide-show-svg"
          width={windowWidth}
          height={0}
          className="w-full h-auto object-contain"
        />
        <SectionWrapper title="Donate" backgroundColor="secondary">
          <h3 className="font-lato font-bold text-2xl text-white">
            Help Us Transform The Children’s Lives!
          </h3>
          <p className="text-lg font-lato font-light text-justify leading-10 text-white">
            Every child deserves the chance to see, hear, learn, and move
            freely. Your donation directly funds life-changing medical
            interventions and essential assistive devices—from sight-restoring
            cataract surgeries and specialized wheelchairs to hearing aids,
            Braille books, and corrective eyeglasses. By donating today, you
            provide marginalized children with disabilities in Bangladesh the
            vital tools they need to break free from isolation, access
            education, and step into a barrier-free future.
          </p>
          <div className="flex w-full gap-9">
            <Image
              src="/images/SlideShow/8.JPG"
              alt="donate"
              width={400}
              height={300}
              className="w-1/2 h-auto object-cover"
            />
            <div className="flex flex-col gap-4 w-1/2">
              <h3 className="font-lato font-semibold text-2xl text-white">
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
          <div className="flex w-full items-center justify-end">
            <Link
              href="/donate"
              className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
            >
              Donate
            </Link>
          </div>
        </SectionWrapper>
        <Image
          src="/svg/wave-black-flipped.svg"
          alt="slide-show-svg"
          width={windowWidth}
          height={0}
          className="w-full h-auto object-contain"
        />
        <SectionWrapper title="Our Partners" backgroundColor="white">
          <div className="overflow-hidden w-full mt-10">
            <div className="flex gap-2 w-max animate-marquee">
              {[...partners, ...partners].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt={`gallery ${index + 1}`}
                  width={300}
                  height={100}
                  className="flex-shrink-0 h-20 object-contain"
                />
              ))}
            </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}
