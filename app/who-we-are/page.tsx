"use client";

import Image from "next/image";
import Link from "next/link";
import InteractiveMap from "@/components/InteractiveMap";
import NetworkCard from "@/components/NetworkCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { networksData, partners } from "@/constants/data";

export default function WhoWeAre() {
  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader imageUrl="/images/school.jpg" title="Who We Are" />

      {/* Stats and Intro Section */}
      <div className="flex w-full max-w-7xl flex-col items-center justify-center gap-8 py-10 px-4 sm:px-6 lg:px-8 lg:py-16 text-black">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-6 w-full lg:grid-cols-4 lg:gap-4 px-2 sm:px-6">
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
              5,000+
            </h1>
            <h3 className="font-lato text-xs sm:text-sm font-medium">
              CHILDREN WITH CP REGISTERED
            </h3>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
              1,250+
            </h1>
            <h3 className="font-lato text-xs sm:text-sm font-medium">
              FAMILIES PARTICIPATED IN REHABILITATION TRAINING
            </h3>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
              25,000+
            </h1>
            <h3 className="font-lato text-xs sm:text-sm font-medium">
              CHILDREN SCREENED
            </h3>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-lato text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
              100%
            </h1>
            <h3 className="font-lato text-xs sm:text-sm font-medium">
              EVIDENCE-BASED PROGRAMS
            </h3>
          </div>
        </div>

        {/* Intro Paragraph */}
        <p className="font-lato text-base sm:text-lg text-justify mt-4 sm:mt-8 leading-relaxed">
          Established in 2000 (formerly known as the Child Sight Foundation),
          CSF Global is an independent notforprofit organization dedicated to
          fostering an inclusive, rights-based society for children with
          disabilities throughout Bangladesh. We maintain a long-term commitment
          to rural and regional communities, targeting our support toward
          marginalized groups, impoverished households, and girls with
          disabilities who face disproportionate structural barriers.
          <br />
          <br />
          By bridging the gap between field-level healthcare provision and
          scientific research, we empower families, mobilize local communities,
          and deliver high-quality, internationally endorsed interventions
          designed to eliminate preventable childhood impairments.
        </p>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mt-4 sm:mt-8 items-center">
          <div className="w-full h-64 sm:h-80 relative overflow-hidden">
            <Image
              src="/images/gallery/15.jpg"
              alt="Gallery Image 15"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 px-2 sm:px-6 lg:px-10 justify-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold text-black">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg font-lato text-justify leading-relaxed">
              To eliminate preventable causes of childhood impairment across
              Bangladesh and ensure that all children with disabilities have
              uncompromised access to high-quality health, rehabilitation,
              education, and social inclusion programs.
            </p>
          </div>

          <div className="flex flex-col gap-4 px-2 sm:px-6 lg:px-10 justify-center order-4 lg:order-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold text-black">
              Our Vision
            </h2>
            <p className="text-base sm:text-lg font-lato text-justify leading-relaxed">
              To establish a rights-based inclusive society for children with
              disabilities in Bangladesh and produce robust scientific evidence
              to seamlessly guide global and local program planners.
            </p>
          </div>
          <div className="w-full h-64 sm:h-80 relative overflow-hidden order-3 lg:order-4">
            <Image
              src="/images/parents.jpg"
              alt="Parents and children"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Hearts and Minds Section */}
      <SectionWrapper
        title="The Hearts and Minds Behind Our Mission"
        backgroundColor="grey"
      >
        <div className="flex flex-col lg:flex-row w-full items-stretch gap-8">
          <div className="relative w-full lg:w-1/2 min-h-[18rem] sm:min-h-[22rem] overflow-hidden">
            <Image
              src="/images/gallery/6.jpg"
              alt="Team Image"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2 pt-2 lg:pt-4 flex flex-col items-center justify-between gap-6">
            <p className="font-lato text-justify text-base sm:text-lg leading-relaxed">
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
                className="px-6 py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
              >
                Meet Our People →
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Flipped Wave Divider */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey-flipped.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Where We Work Section */}
      <SectionWrapper title="Where We Work" backgroundColor="white">
        <div className="flex flex-col lg:flex-row w-full gap-8">
          <div className="w-full lg:w-1/2">
            <InteractiveMap />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <p className="font-lato text-justify text-base sm:text-lg leading-relaxed">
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
              <div className="flex flex-col gap-3">
                <span className="font-lato font-bold text-lg sm:text-xl">
                  CSF Global is currently operating in:
                </span>
                <ul className="list-disc list-inside font-lato text-base sm:text-lg space-y-1">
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
                className="px-6 py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Our History Section */}
      <SectionWrapper title="Our History" backgroundColor="white">
        <div className="flex flex-col gap-6 w-full">
          <p className="font-lato text-justify text-base sm:text-lg leading-relaxed">
            Born out of pioneering research into childhood blindness in 2000,
            CSF Global began by mapping visual health across all 64 districts of
            Bangladesh. Over the last two decades, we have evolved from a
            specialized pediatric eye care initiative into an international
            leader in disability-inclusive development. By innovating the Key
            Informant Method, establishing the nation's first Cerebral Palsy
            Register, and opening dedicated therapy centers, we continue to
            transform rural healthcare and build a barrier-free world.
          </p>
          <div className="flex w-full items-center justify-center py-4 sm:py-8 overflow-x-auto">
            <Image
              src="/svg/history.svg"
              alt="History Timeline"
              width={800}
              height={400}
              className="w-full max-w-4xl h-auto object-contain min-w-[300px]"
            />
          </div>
          <div className="flex w-full items-center justify-end">
            <Link
              href="/who-we-are/our-history"
              className="px-6 py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Wave Divider */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Our Network Section */}
      <SectionWrapper title="Our Network" backgroundColor="grey">
        <div className="flex flex-col gap-6 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {networksData.slice(0, 4).map((network) => (
              <NetworkCard
                key={network.id}
                id={network.id}
                title={network.title}
                description={network.description}
              />
            ))}
          </div>
          <div className="flex w-full items-center justify-end">
            <Link
              href="/who-we-are/our-network"
              className="px-6 py-3 bg-primary text-white font-normal text-base sm:text-lg hover:bg-secondary transition-colors duration-300"
            >
              See All Networks →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Flipped Wave Divider */}
      <div className="relative w-full h-auto">
        <Image
          src="/svg/wave-grey-flipped.svg"
          alt=""
          width={1920}
          height={120}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Our Partners Section */}
      <SectionWrapper title="Our Partners" backgroundColor="white">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 w-full">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-gray-100 rounded-sm aspect-square"
            >
              <Image
                src={partner}
                alt="Partner logo"
                width={100}
                height={100}
                className="max-h-16 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
