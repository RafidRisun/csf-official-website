"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { openingData } from "@/constants/data";
import { useParams } from "next/navigation";
import React from "react";

export default function OpeningDetails() {
  const params = useParams();
  const openingId = params?.id;

  const opening = openingData.find((item) => item.id === Number(openingId));

  if (!opening) {
    return (
      <SectionWrapper title="Position Not Found" backgroundColor="white">
        <div className="flex flex-col items-center justify-center py-12 w-full text-center">
          <p className="text-lg text-gray-600 font-lato">
            The opening you are looking for does not exist or has been removed.
          </p>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper title={opening.title} backgroundColor="white">
      <div className="flex flex-col items-center w-full bg-white px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl border border-black/10 bg-white p-4 sm:p-6 lg:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 font-lato text-secondary">
            {opening.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-base font-lato">
            <p>
              <strong>Location:</strong> {opening.location}
            </p>
            <p>
              <strong>Type:</strong> {opening.type}
            </p>
            <p>
              <strong>Department:</strong> {opening.department}
            </p>
            <p>
              <strong>Commitment:</strong> {opening.commitment}
            </p>
            <p className="sm:col-span-2">
              <strong>Duration:</strong> {opening.duration}
            </p>
          </div>

          <div className="mb-6 font-lato">
            <strong className="block text-lg mb-2">Overview:</strong>
            <p className="text-base leading-relaxed text-justify">
              {opening.overview}
            </p>
          </div>

          {opening.responsibilities && opening.responsibilities.length > 0 && (
            <div className="mb-8 font-lato">
              <strong className="block text-lg mb-2">Responsibilities:</strong>
              <ul className="list-disc list-inside space-y-2 text-base pl-2">
                {opening.responsibilities.map((resp: string, index: number) => (
                  <li key={index} className="leading-relaxed">
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-3 w-full border-t border-gray-100 pt-6 font-lato">
            <h4 className="font-bold text-xl sm:text-2xl">
              To apply, submit your CV and cover letter:
            </h4>
            <p className="text-base sm:text-lg font-light">
              <span className="font-bold">Email:</span>{" "}
              <a
                href={`mailto:internships@csf.org?subject=${encodeURIComponent(
                  `${opening.title} Application`,
                )}`}
                className="text-primary hover:underline font-medium"
              >
                internships@csf.org
              </a>
            </p>
            <p className="text-base sm:text-lg font-light">
              <span className="font-bold">Subject:</span> {opening.title}{" "}
              Application
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
