"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Link from "next/link";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";

import { Send } from "lucide-react";

export default function WorkWithUs() {
  const site = useSiteContent();
  const copy = site.app_work_with_us_page;
  const openingData = site.openingData.items;

  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader
        imageUrl={copy.imageUrl__images_work_with_us_banner_jpg}
        title={copy.title_Work_With_Us}
      />

      {/* Volunteer Section */}
      <SectionWrapper
        title={copy.title_Vacancy_Announcement}
        backgroundColor="white"
      >
        <div className="flex flex-col gap-6">
          <p className="font-lato text-base font-normal leading-relaxed text-black/90 sm:text-lg text-justify">
            {copy.text_Empowering_children_and_lifting_up_margi}
          </p>
          <h2 className="font-lato text-2xl font-bold text-black sm:text-3xl">
            {copy.text_Current_Volunteer_Opportunities}
          </h2>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 w-full">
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
                {copy.text_No_current_volunteer_opportunities_avail}
              </p>
            )}
          </div>
        </div>
      </SectionWrapper>

      <section
        aria-labelledby="contact-form-heading"
        className="w-full bg-accent py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {copy.text_Get_in_touch}
              </p>
              <h2
                id="contact-form-heading"
                className="mt-3 font-afacad text-4xl font-bold leading-tight text-secondary sm:text-5xl"
              >
                {copy.text_Start_a_Conversation_With_Our_Team}
              </h2>
            </div>
            <p className="border-l-4 border-primary pl-5 font-lato text-base leading-7 text-black/65 lg:justify-self-end">
              {copy.text_Ask_about_our_medical_services__research}
            </p>
          </div>

          <div className="border border-black/15 border-t-8 border-t-primary bg-white p-6 sm:p-10 lg:p-12">
            <div className="mb-8 flex flex-col gap-2 border-b border-black/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-afacad text-2xl font-bold text-secondary sm:text-3xl">
                  {copy.text_Send_Us_a_Message}
                </h3>
                <p className="mt-2 font-lato text-sm leading-6 text-black/55">
                  {copy.text_We_will_route_your_request_to_the_approp}
                </p>
              </div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.12em] text-primary">
                {copy.text___Required_fields}
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    {copy.text_Full_Name}
                    <span className="text-primary">{copy.text__}</span>
                  </label>
                  <input
                    type="text"
                    name="full-name"
                    id="full-name"
                    required
                    placeholder={copy.placeholder_e_g__Dr__Rahat_Chowdhury}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    {copy.text_Email_Address}
                    <span className="text-primary">{copy.text__}</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder={copy.placeholder_you_example_com}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    {copy.text_Phone_Number}{" "}
                    <span className="font-normal text-black/40">
                      {copy.text__Optional_}
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    placeholder={copy.placeholder__880_1700_000000}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    {copy.text_Subject}
                    <span className="text-primary">{copy.text__}</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    required
                    placeholder={copy.placeholder_Brief_subject_of_your_message}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                >
                  {copy.text_Message}
                  <span className="text-primary">{copy.text__}</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder={
                    copy.placeholder_How_can_we_assist_you_or_collaborat
                  }
                  className="mt-2 block w-full resize-y border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-5 border-t border-black/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl font-lato text-xs leading-5 text-black/50">
                  <strong className="text-black/75">
                    {copy.text_Medical_referrals_}
                  </strong>{" "}
                  {copy.text_For_urgent_inquiries_or_rural_camp_regis}
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-primary px-7 py-4 font-lato text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-secondary focus:outline-none sm:w-auto"
                >
                  <span>{copy.text_Send_Message}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Donate Section */}
      <SectionWrapper
        title={copy.title_Help_transform_a_child_s_life}
        backgroundColor="secondary"
      >
        <div className="flex w-full justify-between lg:items-end">
          <div className="max-w-3xl space-y-5">
            <p className="font-lato text-base leading-8 text-white sm:text-lg">
              {copy.text_Your_donation_funds_medical_intervention}
            </p>
            <p className="font-lato text-base font-light leading-8 text-white sm:text-lg">
              {copy.text_It_also_helps_families_access_rehabilita}
            </p>
          </div>

          <Link
            href={copy.href__donate}
            className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 font-lato text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary lg:w-auto"
          >
            {copy.text_Donate_now__}
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}
