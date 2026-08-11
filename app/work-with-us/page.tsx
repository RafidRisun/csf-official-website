"use client";

import Image from "next/image";
import Link from "next/link";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { donateItems, openingData } from "@/constants/data";

export default function WorkWithUs() {
  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader
        imageUrl="/images/work-with-us/banner.jpg"
        title="Work With Us"
      />

      {/* Donate Section */}
      <SectionWrapper title="Donate" backgroundColor="white">
        <div className="flex flex-col gap-6">
          <h3 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            Help Us Transform Children’s Lives!
          </h3>
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg sm:leading-8 text-justify">
            Every child deserves the chance to see, hear, learn, and move
            freely. Your donation directly funds life-changing medical
            interventions and essential assistive devices—from sight-restoring
            cataract surgeries and specialized wheelchairs to hearing aids,
            Braille books, and corrective eyeglasses. By donating today, you
            provide marginalized children with disabilities in Bangladesh the
            vital tools they need to break free from isolation, access
            education, and step into a barrier-free future.
          </p>

          <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            <div className="relative aspect-[4/3] w-full lg:w-1/2 overflow-hidden rounded-lg shadow-sm">
              <Image
                src="/images/SlideShow/8.JPG"
                alt="Donate to support children"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex w-full flex-col gap-4 lg:w-1/2">
              <h3 className="font-lato text-xl font-semibold text-black sm:text-2xl">
                How You Can Help
              </h3>
              <div className="flex flex-col gap-6">
                {donateItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="relative h-10 w-10 shrink-0 mt-1">
                      <Image
                        src={item.url}
                        alt={item.title}
                        fill
                        className="object-contain brightness-0"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="font-lato text-lg font-semibold text-black">
                        {item.title}
                      </h4>
                      <p className="font-lato text-sm font-light leading-relaxed text-black/80 sm:text-base text-justify">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex w-full items-center justify-end">
            <Link
              href="/donate"
              className="inline-block rounded-md bg-primary px-8 py-3 font-lato text-base font-medium text-white transition-colors duration-300 hover:bg-secondary"
            >
              Donate Now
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

      {/* Volunteer Section */}
      <SectionWrapper title="Volunteer" backgroundColor="grey">
        <div className="flex flex-col gap-6">
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg text-justify">
            Empowering children and lifting up marginalized families requires
            diverse talents and collective dedication. Explore our open
            volunteer positions below to see how you can contribute your unique
            skills to our clinical, research, or community teams.
          </p>
          <h2 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            Current Volunteer Opportunities
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
            {openingData.length > 0 ? (
              openingData.map((opening) => (
                <OpeningCard
                  key={opening.id}
                  id={opening.id}
                  title={opening.title}
                  location={opening.location}
                  type={opening.type}
                />
              ))
            ) : (
              <p className="col-span-full font-lato text-base text-gray-600">
                No current volunteer opportunities available at this time.
              </p>
            )}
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

      {/* Internship Section */}
      <SectionWrapper title="Internship" backgroundColor="white">
        <div className="flex flex-col gap-6 w-full">
          <h3 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            Shape The Future of Grassroots Healthcare
          </h3>
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg sm:leading-8 text-justify">
            We are always looking for passionate, driven interns to support our
            technical, research, and field coordination teams. Gain valuable,
            practical experience while playing a direct role in creating a
            rights-based, inclusive society.
          </p>

          <div className="rounded-lg bg-gray-50 p-6 border border-gray-100 flex flex-col gap-2 w-full">
            <h4 className="font-lato font-bold text-xl text-black sm:text-2xl">
              Submit your CV and area of interest:
            </h4>
            <p className="font-lato text-base sm:text-lg text-black">
              <span className="font-semibold">Email: </span>
              <a
                href="mailto:internships@csf.org"
                className="text-primary hover:underline font-medium"
              >
                internships@csf.org
              </a>
            </p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
