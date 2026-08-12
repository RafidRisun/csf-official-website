"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center justify-center bg-black">
      {/* Top Banner / Newsletter Section */}
      <div className="relative flex w-full flex-col items-center justify-center px-4 py-16 sm:py-24 md:py-28">
        <Image
          src="/images/gallery/9.jpg"
          alt="Newsletter background"
          fill
          className="z-0 object-cover opacity-60"
        />

        <div className="z-10 flex w-full max-w-7xl flex-col items-start justify-center gap-6 sm:gap-8 md:gap-12">
          <h1 className="font-afacad text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Newsletter
          </h1>

          <div className="flex w-full max-w-7xl flex-col items-center justify-center gap-4 rounded-md bg-white p-6 text-black sm:gap-6 sm:p-10 md:py-14">
            <h2 className="font-lato text-center text-xl font-semibold sm:text-2xl">
              Subscribe to our Newsletter
            </h2>
            <p className="font-lato text-center text-sm font-light text-gray-600 sm:text-base">
              Stay up to date with our activities, events, volunteering
              opportunities, and many more!
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full flex-1 bg-[#F9F9F9] px-4 py-2.5 text-sm text-gray-700 outline-1 outline-gray-300 focus:outline-primary sm:text-base"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-opacity-90 sm:w-auto sm:text-base"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="flex w-full max-w-7xl flex-col gap-10 px-4 py-12 text-white sm:px-6 md:flex-row md:items-start md:justify-between md:py-16">
        {/* Brand Column */}
        <div className="flex flex-col items-start justify-start gap-3">
          <Image
            src="/logo.png"
            alt="CSF Global logo"
            width={150}
            height={150}
            className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
          <h3 className="text-base font-bold tracking-wide">CSF GLOBAL</h3>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-start justify-start gap-3">
          <h3 className="text-lg font-bold text-primary">Quick Links</h3>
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
          <h3 className="text-lg font-bold text-primary">Resources</h3>
          <Link
            href="/how-we-work/our-research"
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
        <div className="flex flex-col items-start gap-4 sm:gap-3 md:items-end">
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/CSFGlobal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              className="flex items-center justify-center rounded-full bg-white p-1.5 transition-transform hover:scale-105"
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
              className="flex items-center justify-center rounded-full bg-white p-1.5 transition-transform hover:scale-105"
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
              className="flex items-center justify-center rounded-full bg-white p-1.5 transition-transform hover:scale-105"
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
