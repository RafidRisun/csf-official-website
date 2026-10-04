"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import SectionWrapper from "@/components/SectionWrapper";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

export default function Profile() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_our_people_detail_page;
  const peopleData = site.peopleData.items;

  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  // Perform single lookup instead of repeating .find() in every JSX element
  const person = peopleData.find((p) => p.id.toString() === id);

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <SectionWrapper title={copy.title_Our_People} backgroundColor="white">
        <div className="flex flex-col gap-8 w-full">
          {person ? (
            <div className="flex flex-col md:flex-row gap-8 w-full items-start">
              {/* Profile Image Container */}
              <div className="relative min-h-[20rem] w-full overflow-hidden bg-gray-100 sm:min-h-[24rem] md:w-1/2 lg:min-h-[32rem]">
                <Image
                  src={person.image || copy.text__placeholder_jpg}
                  alt={person.name || copy.text_Profile_Image}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Profile Details */}
              <div className="flex flex-col gap-4 w-full md:w-1/2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-afacad font-bold text-primary">
                  {person.name}
                </h1>
                <h2 className="text-xl sm:text-2xl font-lato font-medium text-black">
                  {person.position}
                </h2>
                <p className="text-base sm:text-lg font-lato font-normal text-black whitespace-pre-line text-justify leading-relaxed">
                  {person.description || copy.text_Bio_not_available_}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full py-20 text-center gap-2">
              <p className="text-xl font-lato text-gray-500 font-medium">
                {copy.text_Profile_not_found}
              </p>
              <p className="text-sm font-lato text-gray-400">
                {copy.text_The_requested_person_profile_could_not_b}
              </p>
            </div>
          )}

          {/* Back Navigation */}
          <div className="flex w-full justify-start pt-4 border-t border-gray-100">
            <button
              onClick={() => router.back()}
              className="px-6 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 rounded-sm"
            >
              {copy.text___Back}
            </button>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
