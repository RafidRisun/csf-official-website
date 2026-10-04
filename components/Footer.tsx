"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const site = useSiteContent();
  const copy = site.components_Footer;
  const contactDetails = site.contactDetails.items;
  const facebookUrl = site.facebookUrl.items;
  const youtubeChannel = site.youtubeChannels.items.at(-1);
  const socialIcons = site.socialIcons;
  const footerLinks = copy.footerLinks;

  return (
    <footer className="w-full bg-black font-lato text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_0.8fr_1.6fr_0.8fr] md:py-14 lg:px-4">
        <div className="flex flex-col items-start gap-2">
          <Link
            href={copy.href__}
            aria-label={copy.aria_label_CSF_Global_home}
            className="inline-block"
          >
            <Image
              src={copy.src__logo_png}
              alt={copy.alt_CSF_Global_logo}
              width={112}
              height={112}
              className="h-20 w-20 object-contain"
            />
          </Link>
          <span className="text-lg font-bold uppercase tracking-[0.14em] text-primary mt-2">
            {copy.text_CSF_Global}
          </span>
          <p className="max-w-xs text-sm leading-6 text-white/65">
            {copy.text_Enabling_Children__Empowering_People}
          </p>
        </div>

        <nav aria-label={copy.aria_label_Footer_navigation}>
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
            {copy.text_Explore}
          </h2>
          <div className="mt-5 flex flex-col items-start gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
            {copy.text_Contact}
          </h2>
          <address className="mt-5 not-italic text-sm leading-6 text-white/75">
            <p className="max-w-md text-white">{contactDetails.address}</p>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2">
              <dt className="font-bold text-white">{copy.text_Tel_}</dt>
              <dd>
                <a
                  href={contactDetails.telephoneHref}
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {contactDetails.telephone}
                </a>
              </dd>
              <dt className="font-bold text-white">{copy.text_Cell_}</dt>
              <dd>
                <a
                  href={contactDetails.cellHref}
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {contactDetails.cell}
                </a>
              </dd>
              <dt className="font-bold text-white">{copy.text_Fax_}</dt>
              <dd>{contactDetails.fax}</dd>
              <dt className="font-bold text-white">{copy.text_Email_}</dt>
              <dd className="min-w-0 break-words">
                <a
                  href={contactDetails.emailHref}
                  className="text-primary transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
                >
                  {contactDetails.email}
                </a>
              </dd>
            </dl>
          </address>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
            {copy.text_Follow_Us}
          </h2>
          <div className="mt-5 flex flex-col items-start gap-3">
            <Link
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-bold transition-colors hover:border-primary hover:text-primary focus-visible:text-primary focus-visible:outline-none"
            >
              {socialIcons.facebook && (
                <Image
                  src={socialIcons.facebook}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0 object-contain"
                />
              )}
              {copy.text_Facebook}
            </Link>

            {youtubeChannel && (
              <Link
                href={youtubeChannel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-bold transition-colors hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary focus-visible:outline-none"
              >
                {socialIcons.youtube && (
                  <Image
                    src={socialIcons.youtube}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                )}
                {copy.text_YouTube}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-xs text-white/45 sm:px-6 lg:px-4">
          {copy.text__}
          {new Date().getFullYear()}
          {copy.text_CSF_Global__All_rights_reserved_}
        </p>
      </div>
    </footer>
  );
}
