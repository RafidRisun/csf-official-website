"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center justify-center bg-black font-lato">
      {/* Top Banner / Newsletter Section */}
      {/* <div className="relative isolate flex w-full flex-col items-center justify-center overflow-hidden px-4 py-16 sm:py-20 md:py-24">
        <Image
          src="/images/gallery/9.jpg"
          alt="Newsletter background"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.94),rgba(0,0,0,0.65)),linear-gradient(0deg,rgba(236,27,35,0.25),transparent)]" />

        <div className="flex w-full max-w-7xl flex-col items-start justify-center gap-7 sm:gap-9">
          <div>
            <p className="mb-2 font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
              The latest from CSF Global
            </p>
            <h2 className="font-afacad text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Stay connected.
            </h2>
          </div>

          <div className="flex w-full flex-col items-start justify-center gap-4 border-t-8 border-primary bg-white p-6 text-black sm:gap-6 sm:p-10 md:flex-row md:items-end md:justify-between md:p-12">
            <div className="max-w-xl">
            <h3 className="font-afacad text-2xl font-bold sm:text-3xl">
              Subscribe to our Newsletter
            </h3>
            <p className="mt-2 font-lato text-sm leading-6 text-black/60 sm:text-base">
              Stay up to date with our activities, events, volunteering
              opportunities, research, and stories from the field.
            </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-xl flex-col gap-2 sm:flex-row md:justify-end"
            >
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="w-full flex-1 border border-black/30 bg-white px-4 py-3 text-sm text-black outline-none transition-colors placeholder:text-black/45 focus:border-primary sm:text-base"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary px-7 py-3 font-afacad text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-black sm:w-auto"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div> */}

      {/* Main Footer Content */}
      <div className="flex w-full max-w-7xl flex-col gap-10 border-t border-white/15 px-4 py-12 text-white sm:px-6 md:grid md:grid-cols-[1.1fr_0.7fr_0.7fr_1.5fr] md:items-start md:py-16 lg:px-4">
        {/* Brand Column */}
        <div className="flex flex-col items-start justify-start gap-3">
          <Image
            src="/logo.png"
            alt="CSF Global logo"
            width={150}
            height={150}
            className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
          <h3 className="font-afacad text-base font-bold uppercase tracking-[0.16em]">
            CSF Global
          </h3>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-start justify-start gap-3">
          <h3 className="font-afacad text-lg font-bold text-primary">
            Quick Links
          </h3>
          <Link
            href="/who-we-are"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            About Us
          </Link>
          <Link
            href="/work-with-us/volunteering"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            Career
          </Link>
          <Link
            href="/donate"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            Donate
          </Link>
        </div>

        {/* Resources */}
        <div className="flex flex-col items-start justify-start gap-3">
          <h3 className="font-afacad text-lg font-bold text-primary">
            Resources
          </h3>
          <Link
            href="/what-we-do/our-research"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            Our Research
          </Link>
          <Link
            href="/resources"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            Brochure
          </Link>
          <Link
            href="/"
            className="text-sm font-light transition-colors hover:underline sm:text-base"
          >
            Contact Us
          </Link>
        </div>

        {/* Contact Info & Social Links */}
        <div className="flex flex-col items-start gap-4 sm:gap-3 md:items-end md:text-right">
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/CSFGlobal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              className="flex items-center justify-center border border-white/25 bg-white p-2 transition-colors hover:border-primary hover:bg-primary"
            >
              <Image
                src="/svg/icons/FacebookLogo.svg"
                alt="Facebook"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </Link>
            <Link
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Contact"
              className="flex items-center justify-center border border-white/25 bg-white p-2 transition-colors hover:border-primary hover:bg-primary"
            >
              <Image
                src="/svg/icons/WhatsappLogo.svg"
                alt="WhatsApp"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </Link>
            <Link
              href="https://www.linkedin.com/company/csf-global"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center justify-center border border-white/25 bg-white p-2 transition-colors hover:border-primary hover:bg-primary"
            >
              <Image
                src="/svg/icons/LinkedinLogo.svg"
                alt="LinkedIn"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 text-sm sm:text-base">
            <span className="text-white font-medium">Mail us:</span>
            <Link
              href="mailto:csglobal@gmail.com"
              className="font-light text-primary hover:underline"
            >
              csglobal@gmail.com
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 text-sm sm:text-base">
            <span className="text-white font-medium">Address:</span>
            <span className="font-light text-primary">Banani, Dhaka</span>
          </div>

          <p className="mt-2 text-xs font-light text-gray-400 sm:text-sm">
            © {new Date().getFullYear()} CSF Global. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
