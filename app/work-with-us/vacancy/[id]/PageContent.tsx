"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import SectionWrapper from "@/components/SectionWrapper";

import { useParams } from "next/navigation";
import React from "react";

export default function OpeningDetails() {
  const site = useSiteContent();
  const copy = site.app_work_with_us_vacancy_detail_page;
  const openingData = site.openingData.items;

  const params = useParams();
  const openingId = params?.id;

  const opening = openingData.find((item) => item.id === Number(openingId));

  if (!opening) {
    return (
      <SectionWrapper
        title={copy.title_Position_Not_Found}
        backgroundColor="white"
      >
        <div className="flex flex-col items-center justify-center py-12 w-full text-center">
          <p className="text-lg text-gray-600 font-lato">
            {copy.text_The_opening_you_are_looking_for_does_not}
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
              <strong>{copy.text_Location_}</strong> {opening.location}
            </p>
            <p>
              <strong>{copy.text_Type_}</strong> {opening.type}
            </p>
            <p>
              <strong>{copy.text_Department_}</strong> {opening.department}
            </p>
            <p>
              <strong>{copy.text_Commitment_}</strong> {opening.commitment}
            </p>
            <p className="sm:col-span-2">
              <strong>{copy.text_Duration_}</strong> {opening.duration}
            </p>
          </div>

          <div className="mb-6 font-lato">
            <strong className="block text-lg mb-2">
              {copy.text_Overview_}
            </strong>
            <p className="text-base leading-relaxed text-justify">
              {opening.overview}
            </p>
          </div>

          {opening.responsibilities && opening.responsibilities.length > 0 && (
            <div className="mb-8 font-lato">
              <strong className="block text-lg mb-2">
                {copy.text_Responsibilities_}
              </strong>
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
              {copy.text_To_apply__submit_your_CV_and_cover_lette}
            </h4>
            <p className="text-base sm:text-lg font-light">
              <span className="font-bold">{copy.text_Email_}</span>{" "}
              <a
                href={formatContent(
                  copy.template_mailto_internships_csf_org_subject_,
                  {
                    value0: encodeURIComponent(
                      `${opening.title} ${copy.text_Application}`,
                    ),
                  },
                )}
                className="text-primary hover:underline font-medium"
              >
                {copy.text_internships_csf_org}
              </a>
            </p>
            <p className="text-base sm:text-lg font-light">
              <span className="font-bold">{copy.text_Subject_}</span>{" "}
              {opening.title} {copy.text_Application}
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
