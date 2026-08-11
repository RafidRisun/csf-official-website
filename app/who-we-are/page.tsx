"use client";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, newsData, partners } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function WhoWeAre() {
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
      <PageHeader imageUrl="/images/school.jpg" title="Who We Are" />
      <div className="flex flex-col items-center justify-center gap-8 py-16 max-w-7xl w-full text-black">
        <div className="flex items-start justify-between gap-4 w-full px-15">
          <div className="flex flex-col gap-2 items-center justify-center w-30">
            <h1 className="text-5xl font-lato font-extrabold text-primary">
              5,000+
            </h1>
            <h3 className="text-sm font-lato font-medium text-center">
              CHILDREN WITH CP REGISTERED
            </h3>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center w-60">
            <h1 className="text-5xl font-lato font-extrabold text-primary">
              1,250+
            </h1>
            <h3 className="text-xs font-lato font-medium text-center">
              FAMILIES PARTICIPATED IN REHABILITATION TRAINING
            </h3>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center w-60">
            <h1 className="text-5xl font-lato font-extrabold text-primary">
              25,000+
            </h1>
            <h3 className="text-sm font-lato font-medium text-center">
              CHILDREN SCREENED
            </h3>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center w-30">
            <h1 className="text-5xl font-lato font-extrabold text-primary">
              100%
            </h1>
            <h3 className="text-sm font-lato font-medium text-center">
              EVIDENCE-BASED PROGRAMS
            </h3>
          </div>
        </div>
        <p className="text-lg font-lato text-justify mt-8">
          Established in 2000 (formerly known as the Child Sight Foundation),
          CSF Global is an independent notforprofit organization dedicated to
          fostering an inclusive, rights-based society for children with
          disabilities throughout Bangladesh. We maintain a long-term commitment
          to rural and regional communities, targeting our support toward
          marginalized groups, impoverished households, and girls with
          disabilities who face disproportionate structural barriers. <br />{" "}
          <br /> By bridging the gap between field-level healthcare provision
          and scientific research, we empower families, mobilize local
          communities, and deliver high-quality, internationally endorsed
          interventions designed to eliminate preventable childhood impairments.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full mt-8">
          <div className="w-full h-80 relative">
            <Image
              src="/images/gallery/15.jpg"
              alt="Gallery Image 15"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-full h-36 flex flex-col gap-4 px-14 py-34 items-start justify-center">
            <h2 className="text-4xl font-lato font-bold text-black">
              Our Mission
            </h2>
            <p className="text-lg font-lato text-justify">
              To eliminate preventable causes of childhood impairment across
              Bangladesh and ensure that all children with disabilities have
              uncompromised access to high-quality health, rehabilitation,
              education, and social inclusion programs.
            </p>
          </div>
          <div className="w-full h-36 flex flex-col gap-4 px-14 py-34 items-start justify-center">
            <h2 className="text-4xl font-lato font-bold text-black">
              Our Vision
            </h2>
            <p className="text-lg font-lato text-justify">
              To establish a rights-based inclusive society for children with
              disabilities in Bangladesh and produce robust scientific evidence
              to seamlessly guide global and local program planners.
            </p>
          </div>
          <div className="w-full h-80 relative">
            <Image
              src="/images/parents.jpg"
              alt="Gallery Image 15"
              fill
              className="object-cover"
            />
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
      <SectionWrapper
        title="The Hearts and Minds Behind Our Mission"
        backgroundColor="grey"
      >
        <div className="flex w-full items-stretch gap-8">
          <div className="relative w-1/2 overflow-hidden">
            <Image
              src="/images/gallery/6.jpg"
              alt="Team Image"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-1/2 pt-8 flex flex-col items-center gap-8">
            <p className="font-lato text-justify text-lg">
              Behind every statistic, research paper, and successful surgery is
              a dedicated team of public health professionals, researchers,
              mobile medical specialists, and thousands of passionate community
              volunteers. From pioneering international disability studies to
              navigating the remote, rural pathways of Bangladesh, our people
              are bound by a single commitment: ensuring no child is left
              isolated by a treatable condition. We don’t just work in
              communities; we embed ourselves within them, working hand-in-hand
              with families to build an equal, barrier-free future.
            </p>
            <div className="flex w-full items-center justify-end">
              <Link
                href="/who-we-are/our-people"
                className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
              >
                Meet Our People →
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <Image
        src="/svg/wave-grey-flipped.svg"
        alt="slide-show-svg"
        width={windowWidth}
        height={0}
        className="w-full h-auto object-contain"
      />
      <SectionWrapper title="Where We Work" backgroundColor="white">
        <div className="flex w-full gap-4">
          <div className="w-1/2">
            <InteractiveMap />
          </div>
          <div className="w-1/2 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-8">
              <p className="font-lato text-justify text-lg">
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
              <div className="flex flex-col gap-4">
                <span className="font-lato font-bold text-xl">
                  CSF Global is currently operating in:
                </span>
                <ul className="list-disc list-inside font-lato text-xl">
                  <li>Bangladesh</li>
                  <li>Nepal</li>
                  <li>Indonesia</li>
                  <li>Australia</li>
                </ul>
              </div>
            </div>
            <div className="flex w-full items-center justify-end">
              <Link
                href="/who-we-are/where-we-work"
                className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <SectionWrapper title="Our History" backgroundColor="white">
        <p className="font-lato text-justify text-lg">
          Born out of pioneering research into childhood blindness in 2000, CSF
          Global began by mapping visual health across all 64 districts of
          Bangladesh. Over the last two decades, we have evolved from a
          specialized pediatric eye care initiative into an international leader
          in disability-inclusive development. By innovating the Key Informant
          Method, establishing the nation's first Cerebral Palsy Register, and
          opening dedicated therapy centers, we continue to transform rural
          healthcare and build a barrier-free world.
        </p>
        <div className="flex w-full items-center justify-center py-8">
          <Image
            src="/svg/history.svg"
            alt="History"
            width={800}
            height={400}
            className="h-240 object-contain"
          />
        </div>
        <div className="flex w-full items-center justify-end">
          <Link
            href="/who-we-are/our-history"
            className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
          >
            Learn More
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
      <SectionWrapper title="Our Network" backgroundColor="grey">
        <div className="grid grid-cols-4 gap-2 w-full">
          {networksData.slice(0, 4).map((network, index) => (
            <NetworkCard
              key={index}
              id={network.id}
              title={network.title}
              description={network.description}
            />
          ))}
        </div>
        <div className="flex w-full items-center justify-end">
          <Link
            href="/who-we-are/our-network"
            className="px-6 py-3 bg-primary text-white font-normal text-lg hover:bg-secondary transition-colors duration-300"
          >
            See All Networks →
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
      <SectionWrapper title="Our Partners" backgroundColor="white">
        <div className="grid grid-cols-6 gap-2 w-full">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-gray-100 rounded-sm"
            >
              <Image
                src={partner}
                alt="partner"
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
