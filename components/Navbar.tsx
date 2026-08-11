"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
    <nav className="sticky top-0 z-50 flex w-full flex-col bg-white shadow-md">
      {/* Primary Top Bar */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="CSF Logo"
            width={200}
            height={200}
            priority
            className="h-14 w-auto object-contain sm:h-18 lg:h-20"
          />
        </Link>

        {/* Desktop Primary Nav */}
        <div className="hidden h-20 items-center justify-center font-lato text-black lg:flex">
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex h-full items-center justify-center px-4 xl:px-6 font-lato font-light transition-colors duration-300 hover:bg-primary hover:text-white ${
                  isActive ? "bg-black font-medium text-white" : ""
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              // Close Icon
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
              // Hamburger Icon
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

      {/* Desktop Secondary Sub-Nav Bar */}
      {activeSubLinks && (
        <div className="hidden w-full border-t border-gray-100 bg-gray-50/50 lg:flex lg:justify-end">
          <div className="mx-auto flex h-14 w-full max-w-7xl justify-end px-4 font-lato font-light text-black sm:px-6 lg:px-8">
            {activeSubLinks.map(({ href, label }) => {
              const isActive = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex h-full items-center justify-center px-5 text-sm transition-colors duration-300 hover:bg-primary hover:text-white ${
                    isActive ? "bg-primary font-medium text-white" : ""
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white shadow-lg lg:hidden">
          <div className="space-y-1 px-4 pb-4 pt-2 font-lato">
            {navLinks.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <div key={href} className="flex flex-col">
                  <Link
                    href={href}
                    className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-black text-white"
                        : "text-gray-800 hover:bg-gray-100 hover:text-primary"
                    }`}
                  >
                    {label}
                  </Link>

                  {/* Render nested sub-links inside mobile drawer when section is active */}
                  {isActive && activeSubLinks && (
                    <div className="my-1 ml-4 space-y-1 border-l-2 border-primary/30 pl-3">
                      {activeSubLinks.map((subLink) => {
                        const isSubActive = pathname.startsWith(subLink.href);
                        return (
                          <Link
                            key={subLink.href}
                            href={subLink.href}
                            className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                              isSubActive
                                ? "bg-primary font-medium text-white"
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {subLink.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
