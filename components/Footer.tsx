import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="flex flex-col w-full bg-secondary items-center justify-center">
      <div className="flex flex-col items-center justify-center w-full gap-12 py-28 relative">
        <Image
          src="/images/gallery/9.jpg"
          alt="Newsteller"
          fill
          className="object-cover z-0"
        />
        <div className="flex flex-col items-start justify-center gap-12 z-10 max-w-7xl w-full">
          <h1 className="text-5xl font-afacad font-bold text-primary z-10">
            Newsletter
          </h1>
          <div className="flex flex-col items-center justify-center gap-6 z-10 py-14 bg-white w-full max-w-7xl rounded-md text-black">
            <h3 className="text-2xl font-lato font-semibold text-center">
              Subscribe to our Newletter
            </h3>
            <h4 className="text-base font-lato font-light text-center">
              Stay up to date with our activities, events, volunteering
              opportunities and many more!
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 outline-1 outline-gray-300 bg-[#F9F9F9] w-120 text-gray-700"
              />
              <button className="px-4 py-2 bg-primary text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-12 py-16 max-w-7xl w-full text-white">
        <div className="flex flex-col items-start justify-start gap-4">
          <Image
            src="/logo.png"
            alt="logo"
            width={150}
            height={150}
            className="w-26 h-26 object-contain"
          />
          <h3 className="text-base font-bold">CSF GLOBAL</h3>
        </div>
        <div className="flex flex-col items-start justify-start gap-4">
          <h3 className="text-lg font-bold text-primary">Quick Links</h3>
          <Link href="/" className="text-base font-light">
            About Us
          </Link>
          <Link href="/" className="text-base font-light">
            Career
          </Link>
          <Link href="/" className="text-base font-light">
            Donate
          </Link>
        </div>
        <div className="flex flex-col items-start justify-start gap-4">
          <h3 className="text-lg font-bold text-primary">Resources</h3>
          <Link href="/" className="text-base font-light">
            Our Research
          </Link>
          <Link href="/" className="text-base font-light">
            Brochure
          </Link>
          <Link href="/" className="text-base font-light">
            Contact Us
          </Link>
        </div>
        <div className="flex flex-col items-end justify-start gap-4">
          <div className="flex gap-4">
            <Link
              href="https://www.facebook.com/CSFGlobal"
              target="_blank"
              className="flex items-center justify-center p-1 bg-white rounded-full"
            >
              <Image
                src="/svg/icons/FacebookLogo.svg"
                alt="facebook"
                width={30}
                height={30}
                className="w-8 h-8 object-contain"
              />
            </Link>
            <Link
              href="https://wa.me/1234567890"
              target="_blank"
              className="flex items-center justify-center p-1 bg-white rounded-full"
            >
              <Image
                src="/svg/icons/WhatsappLogo.svg"
                alt="whatsapp"
                width={30}
                height={30}
                className="w-8 h-8 object-contain"
              />
            </Link>
            <Link
              href="https://www.linkedin.com/company/csf-global"
              target="_blank"
              className="flex items-center justify-center p-1 bg-white rounded-full"
            >
              <Image
                src="/svg/icons/LinkedinLogo.svg"
                alt="linkedin"
                width={30}
                height={30}
                className="w-8 h-8 object-contain"
              />
            </Link>
          </div>
          <div className="flex gap-2">
            <span className="text-white">Mail us:</span>
            <Link
              href="mailto:csglobal@gmail.com"
              className="text-base font-light text-primary"
            >
              csglobal@gmail.com
            </Link>
          </div>
          <div className="flex gap-2">
            <span className="text-white">Address:</span>
            <span className="text-base font-light text-primary">
              Banani, Dhaka
            </span>
          </div>
          <p className="text-base font-light">
            © {new Date().getFullYear()} CSF Global. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
