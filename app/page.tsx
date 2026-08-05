"use client";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useEffect, useState } from "react";
import { slideImages } from "@/constants/data";
import SlideShow from "@/components/SlideShow";
import CoresCard from "@/components/home/CoresCard";
import SectionWrapper from "@/components/SectionWrapper";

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
        <SectionWrapper
          title="Together for Children. Together for Change."
          backgroundColor="white"
        >
          <div className="flex flex-col w-full gap-4 flex-1">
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
        </SectionWrapper>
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
        <SectionWrapper title="Our Services" backgroundColor="white">
          <div className="flex flex-wrap gap-2 w-full justify-center">
            <div className="flex flex-col w-1/4 h-16 bg-primary"></div>
            <div className="flex flex-col w-1/4 h-16 bg-primary"></div>
            <div className="flex flex-col w-1/4 h-16 bg-primary"></div>
            <div className="flex flex-col w-1/4 h-16 bg-primary"></div>
          </div>
        </SectionWrapper>
      </main>
      <footer className="flex w-full bg-secondary items-center justify-center">
        <div className="flex flex-col items-start justify-start gap-12 py-16 max-w-7xl w-full text-white">
          <h1 className="text-5xl font-afacad font-bold">Contact Us</h1>
          <p className="text-lg font-lato font-light text-justify">
            CSF Global, 123 Main Street, City, Country | Phone: +123 456 7890 |
            Email: info@csfglobal.org
          </p>
        </div>
      </footer>
    </div>
  );
}
