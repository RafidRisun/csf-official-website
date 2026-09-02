"use client";

import Image from "next/image";
import Link from "next/link";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { donateItems, openingData } from "@/constants/data";
import { Mail, Phone, MapPin, Send, Share2, PlayCircle } from "lucide-react";

export default function WorkWithUs() {
  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader
        imageUrl="/images/work-with-us/banner.jpg"
        title="Work With Us"
      />

      {/* Volunteer Section */}
      <SectionWrapper title="Vacancy Announcement" backgroundColor="white">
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
                No current volunteer opportunities available at this time.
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
                Get in touch
              </p>
              <h2
                id="contact-form-heading"
                className="mt-3 font-afacad text-4xl font-bold leading-tight text-secondary sm:text-5xl"
              >
                Start a Conversation With Our Team
              </h2>
            </div>
            <p className="border-l-4 border-primary pl-5 font-lato text-base leading-7 text-black/65 lg:justify-self-end">
              Ask about our medical services, research collaborations,
              volunteering, or ways to support children and families.
            </p>
          </div>

          <div className="border border-black/15 border-t-8 border-t-primary bg-white p-6 sm:p-10 lg:p-12">
            <div className="mb-8 flex flex-col gap-2 border-b border-black/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-afacad text-2xl font-bold text-secondary sm:text-3xl">
                  Send Us a Message
                </h3>
                <p className="mt-2 font-lato text-sm leading-6 text-black/55">
                  We will route your request to the appropriate department.
                </p>
              </div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.12em] text-primary">
                * Required fields
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    name="full-name"
                    id="full-name"
                    required
                    placeholder="e.g. Dr. Rahat Chowdhury"
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="you@example.com"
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
                    Phone Number{" "}
                    <span className="font-normal text-black/40">
                      (Optional)
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    placeholder="+880 1700 000000"
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                  >
                    Subject <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    required
                    placeholder="Brief subject of your message"
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-lato text-xs font-bold uppercase tracking-wider text-black/70"
                >
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="How can we assist you or collaborate?"
                  className="mt-2 block w-full resize-y border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-5 border-t border-black/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl font-lato text-xs leading-5 text-black/50">
                  <strong className="text-black/75">Medical referrals:</strong>{" "}
                  For urgent inquiries or rural-camp registration, include your
                  district in the subject.
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-primary px-7 py-4 font-lato text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-secondary focus:outline-none sm:w-auto"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Donate Section */}
      <SectionWrapper
        title="Help transform a child's life"
        backgroundColor="secondary"
      >
        <div className="flex w-full justify-between lg:items-end">
          <div className="max-w-3xl space-y-5">
            <p className="font-lato text-base leading-8 text-white sm:text-lg">
              Your donation funds medical interventions and essential assistive
              devices—from sight-restoring surgery and specialized wheelchairs
              to hearing aids, Braille books, and eyeglasses.
            </p>
            <p className="font-lato text-base font-light leading-8 text-white sm:text-lg">
              It also helps families access rehabilitation, inclusive education,
              and community-based support close to home. Together, these
              services give children the opportunity to learn, participate, and
              live with greater independence.
            </p>
          </div>

          <Link
            href="/donate"
            className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 font-lato text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary lg:w-auto"
          >
            Donate now →
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}
