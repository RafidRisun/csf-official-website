"use client";

import PageHeader from "@/components/PageHeader";
import { contactDetails, facebookUrl, youtubeChannels } from "@/constants/site";
import { Mail, Phone, MapPin, Send, Share2, PlayCircle } from "lucide-react";

const contactMethods = [
  {
    label: "Head Office",
    value: contactDetails.address,
    action: "View on map",
    href: "#office-location-heading",
    Icon: MapPin,
  },
  {
    label: "Email Us",
    value: contactDetails.email,
    action: "Write an email",
    href: contactDetails.emailHref,
    Icon: Mail,
  },
  {
    label: "Call Us",
    value: contactDetails.cell,
    action: "Call the office",
    href: contactDetails.cellHref,
    Icon: Phone,
  },
  {
    label: "Facebook",
    value: "CSF Global on Facebook",
    action: "Follow our work",
    href: facebookUrl,
    Icon: Share2,
    external: true,
  },
  {
    label: "YouTube Channel 1",
    value: "youtube.com/@csfglobal9926",
    action: "Watch our stories",
    href: youtubeChannels[0].href,
    Icon: PlayCircle,
    external: true,
  },
  {
    label: "YouTube Channel 2",
    value: "youtube.com/@csfglobal9073",
    action: "Watch our stories",
    href: youtubeChannels[1].href,
    Icon: PlayCircle,
    external: true,
  },
] as const;

export default function StayConnected() {
  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader imageUrl="/images/SlideShow/5.jpg" title="Stay Connected" />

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

      <section
        aria-labelledby="contact-methods-heading"
        className="w-full bg-secondary py-14 text-white sm:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Stay connected
              </p>
              <h2
                id="contact-methods-heading"
                className="mt-2 font-afacad text-3xl font-bold sm:text-4xl"
              >
                Reach Us Directly
              </h2>
            </div>
          </div>

          <div className="grid gap-px bg-white/20 sm:grid-cols-2 lg:grid-cols-3">
            {contactMethods.map(
              ({ label, value, action, href, Icon, ...method }) => (
                <a
                  key={label}
                  href={href}
                  target={"external" in method ? "_blank" : undefined}
                  rel={"external" in method ? "noopener noreferrer" : undefined}
                  className="group flex min-h-56 flex-col bg-secondary p-5 transition-colors hover:bg-primary focus-visible:bg-primary focus-visible:outline-white sm:p-6"
                >
                  <Icon className="h-10 w-10" aria-hidden="true" />
                  <div className="mt-8 flex flex-1 flex-col">
                    <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-primary transition-colors group-hover:text-white/75">
                      {label}
                    </p>
                    <p className="mt-3 break-words font-afacad text-lg font-bold leading-6 text-white">
                      {value}
                    </p>
                    <span className="mt-auto pt-6 font-lato text-xs font-bold uppercase tracking-[0.12em] text-white/60 transition-colors group-hover:text-white">
                      {action} →
                    </span>
                  </div>
                </a>
              ),
            )}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="office-location-heading"
        className="w-full bg-white mt-18"
      >
        <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mb-7 border-l-4 border-primary pl-5">
            <p className="font-lato text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Visit us
            </p>
            <h2
              id="office-location-heading"
              className="mt-2 font-afacad text-3xl font-bold text-secondary sm:text-4xl"
            >
              Find Our Head Office
            </h2>
            <p className="mt-2 font-lato text-sm leading-6 text-black/60 sm:text-base">
              {contactDetails.address}
            </p>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.9473340822124!2d90.39845077605193!3d23.78488968745008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7625d931293%3A0xcb77cbb58281c81c!2sCSF%20Global-Child%20Sight%20Foundation!5e0!3m2!1sen!2sbd!4v1788353320290!5m2!1sen!2sbd"
            title="CSF Global head office location on Google Maps"
            width="1800"
            height="600"
            className="h-[28rem] w-full border-0 sm:h-[34rem] lg:h-[600px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </div>
  );
}
