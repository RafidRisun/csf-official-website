"use client";
import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import DonateListItem from "@/components/DonateListItem";
import NewsCard from "@/components/NewsCard";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  donateItems,
  networksData,
  newsData,
  openingData,
  partners,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function WorkWithUs() {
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
      <PageHeader
        imageUrl="/images/work-with-us/banner.jpg"
        title="Work With Us"
      />
      <SectionWrapper title="Donate" backgroundColor="white">
        <h3 className="font-lato font-bold text-2xl text-black">
          Help Us Transform The Children’s Lives!
        </h3>
        <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
          Every child deserves the chance to see, hear, learn, and move freely.
          Your donation directly funds life-changing medical interventions and
          essential assistive devices—from sight-restoring cataract surgeries
          and specialized wheelchairs to hearing aids, Braille books, and
          corrective eyeglasses. By donating today, you provide marginalized
          children with disabilities in Bangladesh the vital tools they need to
          break free from isolation, access education, and step into a
          barrier-free future.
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
            <h3 className="font-lato font-semibold text-2xl text-black">
              How you can help
            </h3>
            <div className="flex flex-col gap-6">
              {donateItems.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-center justify-center"
                >
                  <Image
                    src={item.url}
                    alt="donate item"
                    width={50}
                    height={50}
                    className="w-10 h-10 mx-2 object-contain brightness-0"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="font-lato font-semibold text-lg text-black">
                      {item.title}
                    </h3>
                    <p className="text-lg font-lato font-light text-justify leading-6 text-black">
                      {item.description}
                    </p>
                  </div>
                </div>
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
        src="/svg/wave-grey.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Volunteer" backgroundColor="grey">
        <p className="text-lg font-lato text-justify">
          Empowering children and lifting up marginalized families requires
          diverse talents and collective dedication. Explore our open volunteer
          positions below to see how you can contribute your unique skills to
          our clinical, research, or community teams.
        </p>
        <h2 className="font-lato font-bold text-2xl text-black">
          Current Volunteer Opportunities
        </h2>
        <div className="grid grid-cols-3 gap-2 w-full">
          {openingData.length > 0 ? (
            openingData.map((opening, index) => (
              <OpeningCard
                key={index}
                id={opening.id}
                title={opening.title}
                location={opening.location}
                type={opening.type}
              />
            ))
          ) : (
            <p>No current volunteer opportunities available.</p>
          )}
        </div>
      </SectionWrapper>
      <Image
        src="/svg/wave-grey-flipped.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Internship" backgroundColor="white">
        <h3 className="font-lato font-bold text-2xl text-black">
          Shape The Future of Grassroots Healthcare
        </h3>
        <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
          We are always looking for passionate, driven interns to support our
          technical, research, and field coordination teams. Gain valuable,
          practical experience while playing a direct role in creating a
          rights-based, inclusive society.
        </p>
        <div className="flex flex-col gap-4 w-full">
          <h4 className="font-bold text-2xl">
            Submit your CV and area of interest to:{" "}
          </h4>
          <p className="text-lg font-lato font-light text-justify leading-10 text-black">
            <span className="font-bold">Email:</span>{" "}
            <a
              href="mailto:internships@csf.org"
              className="text-primary hover:underline"
            >
              internships@csf.org
            </a>
          </p>
        </div>
      </SectionWrapper>
    </div>
  );
}
