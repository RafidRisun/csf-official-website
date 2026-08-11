"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { peopleData } from "@/constants/data";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

export default function Profile() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  // Perform single lookup instead of repeating .find() in every JSX element
  const person = peopleData.find((p) => p.id.toString() === id);

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <SectionWrapper title="Our People" backgroundColor="white">
        <div className="flex flex-col gap-8 w-full">
          {person ? (
            <div className="flex flex-col md:flex-row gap-8 w-full items-start">
              {/* Profile Image Container */}
              <div className="w-full md:w-1/2 relative min-h-[20rem] sm:min-h-[26rem] lg:min-h-[38rem] rounded-sm overflow-hidden bg-gray-100">
                <Image
                  src={person.image || "/placeholder.jpg"}
                  alt={person.name || "Profile Image"}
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
                  {person.description || "Bio not available."}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full py-20 text-center gap-2">
              <p className="text-xl font-lato text-gray-500 font-medium">
                Profile not found
              </p>
              <p className="text-sm font-lato text-gray-400">
                The requested person profile could not be located.
              </p>
            </div>
          )}

          {/* Back Navigation */}
          <div className="flex w-full justify-start pt-4 border-t border-gray-100">
            <button
              onClick={() => router.back()}
              className="px-6 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 rounded-sm"
            >
              ← Back
            </button>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
