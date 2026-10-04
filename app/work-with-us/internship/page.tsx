import { getSiteContent } from "@/sanity/lib/content";
import SectionWrapper from "@/components/SectionWrapper";
import React from "react";

export default async function Internship() {
  const site = await getSiteContent();
  const copy = site.app_work_with_us_internship_page;

  return (
    <SectionWrapper title={copy.title_Internship} backgroundColor="white">
      <div className="flex flex-col gap-6 w-full">
        <h3 className="font-lato font-bold text-xl sm:text-2xl text-black">
          {copy.text_Shape_The_Future_of_Grassroots_Healthcar}
        </h3>
        <p className="text-base sm:text-lg font-lato font-normal text-justify leading-relaxed sm:leading-10 text-black">
          {copy.text_We_are_always_looking_for_passionate__dr}
        </p>
        <div className="flex flex-col gap-3 sm:gap-4 w-full">
          <h4 className="font-bold text-xl sm:text-2xl">
            {copy.text_Submit_your_CV_and_area_of_interest_to_}{" "}
          </h4>
          <p className="text-base sm:text-lg font-lato font-light text-justify leading-relaxed sm:leading-10 text-black">
            <span className="font-bold">{copy.text_Email_}</span>{" "}
            <a
              href={copy.href_mailto_internships_csf_org}
              className="text-primary hover:underline"
            >
              {copy.text_internships_csf_org}
            </a>
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
