"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/who-we-are", label: "Who We Are" },
    { href: "/how-we-work", label: "How We Work" },
    { href: "/work-with-us", label: "Work With Us" },
    { href: "/resources", label: "Resources" },
  ];

  const aboutUsLinks = [
    { href: "/who-we-are/our-people", label: "Our People" },
    { href: "/who-we-are/our-history", label: "Our History" },
    { href: "/who-we-are/where-we-work", label: "Where We Work" },
    { href: "/who-we-are/our-network", label: "Our Network" },
  ];

  const howWeWorkLinks = [
    { href: "/how-we-work/our-services", label: "Our Services" },
    { href: "/how-we-work/news-stories", label: "News & Stories" },
    { href: "/how-we-work/our-research", label: "Our Research" },
    { href: "/how-we-work/assistive-devices", label: "Assistive Devices" },
  ];

  const workWithUsLinks = [
    { href: "/donate", label: "Donate" },
    { href: "/work-with-us/volunteering", label: "Volunteer" },
    { href: "/work-with-us/internship", label: "Internship" },
  ];

  // Helper to get active secondary links based on pathname
  const getActiveSubLinks = () => {
    if (pathname.includes("who-we-are")) return aboutUsLinks;
    if (pathname.includes("how-we-work")) return howWeWorkLinks;
    if (pathname.includes("work-with-us")) return workWithUsLinks;
    return null;
  };

  const activeSubLinks = getActiveSubLinks();

  return (
    <nav className="sticky top-0 z-50 flex w-full flex-col border-b border-black/15 border-t-4 border-t-primary bg-white">
      {/* Primary Top Bar */}
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center" aria-label="CSF Global home">
          <Image
            src="/logo.png"
            alt="CSF Logo"
            width={200}
            height={200}
            priority
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Desktop Primary Nav */}
        <div className="hidden h-full items-center justify-center font-afacad text-black lg:flex">
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex h-full items-center justify-center px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-primary hover:text-white xl:px-5 xl:text-sm ${
                  isActive ? "bg-black text-white" : ""
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/donate"
            className="ml-3 bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-black xl:ml-5 xl:text-sm"
          >
            Donate
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center border border-black p-2 text-black transition-colors hover:border-primary hover:bg-primary hover:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Universal Secondary Sub-Nav Bar (Visible on Desktop AND Mobile) */}
      {activeSubLinks && (
        <div className="w-full border-t border-black/10 bg-[#f5f5f5]">
          <div className="no-scrollbar mx-auto flex h-12 w-full max-w-7xl items-center justify-start overflow-x-auto px-4 font-afacad text-black sm:h-14 sm:px-6 lg:justify-end lg:px-4">
            <div className="flex h-full items-center">
              {activeSubLinks.map(({ href, label }) => {
                const isActive = pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex h-full shrink-0 items-center justify-center whitespace-nowrap px-3 text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-300 hover:bg-primary hover:text-white sm:px-5 sm:text-sm ${
                      isActive ? "bg-primary text-white" : ""
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Main Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-black bg-white lg:hidden">
          <div className="space-y-px bg-black px-4 py-4 font-afacad">
            {navLinks.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-sm font-bold uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-primary hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 block bg-primary px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-black"
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
