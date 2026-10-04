"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import Image from "next/image";

export default function Resources() {
  const site = useSiteContent();
  const copy = site.app_donate_page;

  const donateItems = copy.donateItems;

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <PageHeader
        imageUrl={copy.imageUrl__images_Girl_peeking_from_window_jp}
        title={copy.title_Donate}
      />

      {/* Main Donation Overview */}
      <SectionWrapper
        title={copy.title_Donate_for_children_in_need}
        backgroundColor="white"
      >
        <div className="flex flex-col gap-6 text-black">
          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            {copy.text_CSF_Global_is_an_NGO_that_depends_on_gen}
          </p>

          <ul className="list-disc list-inside text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8 pl-2 sm:pl-4 space-y-1">
            <li>{copy.text_Individuals}</li>
            <li>{copy.text_Foundations}</li>
            <li>{copy.text_Corporations}</li>
            <li>{copy.text_Public_Resources}</li>
          </ul>

          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            {copy.text_to_fund_our_programs_and_initiatives__Yo}
          </p>

          {/* Impact Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full my-6">
            {donateItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border border-transparent p-4 transition-colors duration-300 hover:border-primary hover:bg-white"
              >
                <div className="relative w-12 h-12 shrink-0">
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xs sm:text-sm font-lato font-semibold text-gray-700">
                    {item.title}
                  </h3>
                  <h2 className="text-2xl sm:text-3xl font-lato font-extrabold text-primary">
                    {item.amount}
                  </h2>
                </div>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            {copy.text_If_you_would_like_to_support_us_in_gener}
          </p>
        </div>
      </SectionWrapper>

      {/* Bank Account Details */}
      <div className="flex flex-col items-start justify-start gap-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl w-full text-black">
        <h1 className="font-afacad font-extrabold text-3xl sm:text-4xl text-primary">
          {copy.text_Bank_Account_Details}
        </h1>

        <div className="w-full border border-gray-200 bg-gray-50 p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                {copy.text_Account_Name}
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                {copy.text_Child_Sight_Foundation}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                {copy.text_Account_Number___Bank_Branch}
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                {copy.text_34021071}
              </span>
              <span className="font-lato text-gray-600 text-sm">
                {copy.text_Sonali_Bank_Ltd__Pan_Pacific_Sonargaon_H}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                {copy.text_SWIFT_Code}
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                {copy.text_BSONBDDH}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
