"use client";
import { useActionState, useState, type ChangeEvent } from "react";
import { useSiteContent } from "@/sanity/lib/provider";
import {
  contactFieldLimits,
  emptyContactValues,
  type ContactField,
  type ContactFormState,
} from "@/lib/contact-form";
import { submitContactMessage } from "./actions";

import PageHeader from "@/components/PageHeader";

import { Mail, Phone, MapPin, Send, Share2, PlayCircle } from "lucide-react";

export default function StayConnected() {
  const [formValues, setFormValues] = useState(emptyContactValues);
  const [formState, formAction, pending] = useActionState(
    async (
      previousState: ContactFormState,
      formData: FormData,
    ): Promise<ContactFormState> => {
      try {
        const result = await submitContactMessage(previousState, formData);
        if (result.status === "success")
          setFormValues({ ...emptyContactValues });
        return result;
      } catch {
        return {
          status: "error",
          message:
            "Your message could not be sent. Please try again or contact us using the details below.",
        };
      }
    },
    { status: "idle", message: "" },
  );
  const updateField =
    (field: ContactField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormValues((current) => ({ ...current, [field]: event.target.value }));
    };
  const site = useSiteContent();
  const copy = site.app_stay_connected_page;
  const contactDetails = site.contactDetails.items;
  const facebookUrl = site.facebookUrl.items;
  const youtubeChannels = site.youtubeChannels.items;
  const contactMethods = [
    {
      label: copy.label_Head_Office,
      value: contactDetails.address,
      action: copy.action_View_on_map,
      href: "#office-location-heading",
      Icon: MapPin,
    },
    {
      label: copy.label_Email_Us,
      value: contactDetails.email,
      action: copy.action_Write_an_email,
      href: contactDetails.emailHref,
      Icon: Mail,
    },
    {
      label: copy.label_Call_Us,
      value: contactDetails.cell,
      action: copy.action_Call_the_office,
      href: contactDetails.cellHref,
      Icon: Phone,
    },
    {
      label: copy.label_Facebook,
      value: copy.value_CSF_Global_on_Facebook,
      action: copy.action_Follow_our_work,
      href: facebookUrl,
      Icon: Share2,
      external: true,
    },
    ...youtubeChannels.map((channel) => ({
      label: channel.label,
      value: channel.href.replace(/^https?:\/\//, "").split("?")[0],
      action: copy.action_Watch_our_stories,
      href: channel.href,
      Icon: PlayCircle,
      external: true,
    })),
  ] as const;

  return (
    <div className="flex w-full flex-col items-center bg-white overflow-hidden">
      <PageHeader
        imageUrl={copy.imageUrl__images_SlideShow_5_jpg}
        title={copy.title_Stay_Connected}
      />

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

            <form action={formAction} aria-busy={pending} className="space-y-6">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">
                  {copy.text_Leave_this_field_empty || "Leave this field empty"}
                </label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              {formState.message && (
                <p
                  role={formState.status === "error" ? "alert" : "status"}
                  className={`border-l-4 p-4 font-lato text-sm leading-6 ${formState.status === "error" ? "border-red-600 bg-red-50 text-red-800" : "border-green-600 bg-green-50 text-green-800"}`}
                >
                  {formState.message}
                </p>
              )}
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
                    name="fullName"
                    id="full-name"
                    required
                    autoComplete="name"
                    maxLength={contactFieldLimits.fullName}
                    value={formValues.fullName}
                    onChange={updateField("fullName")}
                    disabled={pending}
                    aria-invalid={Boolean(formState.errors?.fullName)}
                    aria-describedby={
                      formState.errors?.fullName ? "full-name-error" : undefined
                    }
                    placeholder={copy.placeholder_e_g__Dr__Rahat_Chowdhury}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {formState.errors?.fullName && (
                    <p
                      id="full-name-error"
                      className="mt-2 font-lato text-sm text-red-700"
                    >
                      {formState.errors.fullName}
                    </p>
                  )}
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
                    autoComplete="email"
                    maxLength={contactFieldLimits.email}
                    value={formValues.email}
                    onChange={updateField("email")}
                    disabled={pending}
                    aria-invalid={Boolean(formState.errors?.email)}
                    aria-describedby={
                      formState.errors?.email ? "email-error" : undefined
                    }
                    placeholder={copy.placeholder_you_example_com}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {formState.errors?.email && (
                    <p
                      id="email-error"
                      className="mt-2 font-lato text-sm text-red-700"
                    >
                      {formState.errors.email}
                    </p>
                  )}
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
                    autoComplete="tel"
                    maxLength={contactFieldLimits.phone}
                    value={formValues.phone}
                    onChange={updateField("phone")}
                    disabled={pending}
                    aria-invalid={Boolean(formState.errors?.phone)}
                    aria-describedby={
                      formState.errors?.phone ? "phone-error" : undefined
                    }
                    placeholder={copy.placeholder__880_1700_000000}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {formState.errors?.phone && (
                    <p
                      id="phone-error"
                      className="mt-2 font-lato text-sm text-red-700"
                    >
                      {formState.errors.phone}
                    </p>
                  )}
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
                    maxLength={contactFieldLimits.subject}
                    value={formValues.subject}
                    onChange={updateField("subject")}
                    disabled={pending}
                    aria-invalid={Boolean(formState.errors?.subject)}
                    aria-describedby={
                      formState.errors?.subject ? "subject-error" : undefined
                    }
                    placeholder={copy.placeholder_Brief_subject_of_your_message}
                    className="mt-2 block w-full border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {formState.errors?.subject && (
                    <p
                      id="subject-error"
                      className="mt-2 font-lato text-sm text-red-700"
                    >
                      {formState.errors.subject}
                    </p>
                  )}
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
                  maxLength={contactFieldLimits.message}
                  value={formValues.message}
                  onChange={updateField("message")}
                  disabled={pending}
                  aria-invalid={Boolean(formState.errors?.message)}
                  aria-describedby={
                    formState.errors?.message ? "message-error" : undefined
                  }
                  placeholder={
                    copy.placeholder_How_can_we_assist_you_or_collaborat
                  }
                  className="mt-2 block w-full resize-y border border-black/25 bg-white px-4 py-3 font-lato text-sm text-black placeholder:text-black/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {formState.errors?.message && (
                  <p
                    id="message-error"
                    className="mt-2 font-lato text-sm text-red-700"
                  >
                    {formState.errors.message}
                  </p>
                )}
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
                  disabled={pending}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-primary px-7 py-4 font-lato text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                >
                  <span>
                    {pending
                      ? copy.text_Sending || "Sending…"
                      : copy.text_Send_Message}
                  </span>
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
                {copy.text_Stay_connected}
              </p>
              <h2
                id="contact-methods-heading"
                className="mt-2 font-afacad text-3xl font-bold sm:text-4xl"
              >
                {copy.text_Reach_Us_Directly}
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
                      {action}
                      {copy.text___2}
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
              {copy.text_Visit_us}
            </p>
            <h2
              id="office-location-heading"
              className="mt-2 font-afacad text-3xl font-bold text-secondary sm:text-4xl"
            >
              {copy.text_Find_Our_Head_Office}
            </h2>
            <p className="mt-2 font-lato text-sm leading-6 text-black/60 sm:text-base">
              {contactDetails.address}
            </p>
          </div>

          <iframe
            src={copy.src_https___www_google_com_maps_embed_p}
            title={copy.title_CSF_Global_head_office_location_on_}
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
