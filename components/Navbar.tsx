"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { facebookUrl, youtubeChannels } from "@/constants/site";

type NavItem = {
  href: string;
  label: string;
  parentActionLabel?: string;
  children?: Array<{ href: string; label: string }>;
};

export default function Navbar() {
  const pathname = usePathname();
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState<string | null>(
    null,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(
    null,
  );

  const navLinks: NavItem[] = [
    {
      href: "/who-we-are",
      label: "Who We Are",
      parentActionLabel: "About us →",
      children: [
        { href: "/who-we-are/our-history", label: "Our History" },
        { href: "/who-we-are/our-people", label: "Our People" },
        { href: "/who-we-are/where-we-work", label: "Our Geographical Reach" },
        { href: "/who-we-are/our-network", label: "Our Network" },
      ],
    },
    {
      href: "/what-we-do",
      label: "What We Do",
      parentActionLabel: "Our Work →",
      children: [
        { href: "/what-we-do/our-services", label: "Our Services" },
        { href: "/what-we-do/assistive-devices", label: "Assistive Devices" },
        { href: "/what-we-do/our-research", label: "Our Research" },
        { href: "/what-we-do/empowerment", label: "Empowerment" },
        { href: "/what-we-do/advocacy", label: "Advocacy" },
        { href: "/what-we-do/news-stories", label: "News & Stories" },
      ],
    },
    {
      href: "/work-with-us",
      label: "Work With Us",
      parentActionLabel: "Contribute to our cause →",
      children: [
        { href: "/work-with-us/vacancy", label: "Vacancy" },
        { href: "/work-with-us/internship", label: "Internship" },
        { href: "/donate", label: "Donate" },
      ],
    },
    { href: "/resources", label: "Resources" },
    { href: "/stay-connected", label: "Stay Connected" },
  ];

  const socialLinks = [
    {
      href: facebookUrl,
      label: "Facebook",
      mark: "f",
    },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileSubmenuOpen(null);
  };

  return (
    <nav className="sticky top-0 z-50 flex w-full flex-col border-b border-black/15 bg-white">
      {/* Primary Top Bar */}
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-28 lg:px-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex h-full items-center self-stretch"
          aria-label="CSF Global home"
        >
          <Image
            src="/logo.png"
            alt="CSF Logo"
            width={200}
            height={200}
            priority
            className="h-full w-auto object-contain"
          />
        </Link>

        <div className="hidden h-full flex-1 flex-col items-end lg:flex">
          {/* Desktop Utility Row */}
          <div className="flex h-8 w-full items-stretch justify-end font-lato text-gray-700">
            {socialLinks.map(({ href, label, mark }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`CSF Global on ${label}`}
                className="flex h-full items-center gap-1.5 border-l border-white/15 px-3 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="min-w-3.5 text-center text-[11px] font-black lowercase leading-none"
                >
                  {mark}
                </span>
                <span className="hidden xl:inline">{label}</span>
              </Link>
            ))}
            <div className="group relative h-full">
              <button
                type="button"
                aria-haspopup="true"
                className="flex h-full items-center gap-1.5 border-l border-white/15 px-3 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="min-w-3.5 text-center text-[11px] font-black leading-none"
                >
                  ▶
                </span>
                <span className="hidden xl:inline">YouTube</span>
              </button>
              <div className="invisible absolute right-0 top-full z-50 min-w-40 border-t-2 border-primary bg-gray-50 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {youtubeChannels.map((channel) => (
                  <Link
                    key={channel.href}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border-b border-black/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-black transition-colors last:border-b-0 hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none"
                  >
                    {channel.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/what-we-do/news-stories"
              className="flex h-full items-center bg-primary px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none xl:px-5"
            >
              News &amp; Events →
            </Link>
          </div>

          {/* Desktop Primary Nav */}
          <div className="flex min-h-0 flex-1 items-center justify-center font-lato text-black">
            {navLinks.map(({ href, label, parentActionLabel, children }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              const isSubmenuOpen = desktopSubmenuOpen === href;

              return (
                <div
                  key={href}
                  onMouseEnter={() => children && setDesktopSubmenuOpen(href)}
                  onMouseLeave={() => children && setDesktopSubmenuOpen(null)}
                  onFocus={() => children && setDesktopSubmenuOpen(href)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setDesktopSubmenuOpen(null);
                    }
                  }}
                  className="relative flex h-full items-center"
                >
                  <Link
                    href={href}
                    aria-haspopup={children ? "true" : undefined}
                    aria-expanded={children ? isSubmenuOpen : undefined}
                    onClick={() => setDesktopSubmenuOpen(null)}
                    className={`flex h-full items-center justify-center gap-2 px-3 text-xs font-regular uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none xl:px-5 xl:text-sm ${
                      isActive ? "bg-black text-white" : ""
                    }`}
                  >
                    {label}
                    {children && (
                      <svg
                        viewBox="0 0 12 8"
                        aria-hidden="true"
                        className={`h-2 w-3 transition-transform duration-200 ${
                          isSubmenuOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          d="M1 1.25 6 6.25l5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    )}
                  </Link>

                  {/* Mega Menu Dropdown */}
                  {children && (
                    <div
                      aria-label={`${label} submenu`}
                      className={`absolute left-0 top-full z-50 min-w-64 divide-y divide-gray-100 border-t-4 border-primary bg-white shadow-xl transition-[opacity,transform,visibility] duration-200 ${
                        isSubmenuOpen
                          ? "pointer-events-auto visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible translate-y-2 opacity-0"
                      }`}
                    >
                      {/* Submenu List Container */}
                      <div className="flex flex-col">
                        {/* Highlighted Main Page Link at the top of the list */}
                        <Link
                          href={href}
                          onClick={() => setDesktopSubmenuOpen(null)}
                          className="block border-b border-gray-100 bg-primary/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.09em] text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          {parentActionLabel}
                        </Link>

                        {/* Child Links */}
                        {children.map((child) => {
                          const isChildActive = pathname.startsWith(child.href);

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setDesktopSubmenuOpen(null)}
                              className={`block px-5 py-3 text-xs font-bold uppercase tracking-[0.09em] text-black transition-colors hover:bg-primary hover:text-white ${
                                isChildActive ? "bg-primary text-white" : ""
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => {
              const nextMenuState = !mobileMenuOpen;
              setMobileMenuOpen(nextMenuState);
              if (!nextMenuState) setMobileSubmenuOpen(null);
            }}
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

      {/* Mobile Main Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-black bg-white lg:hidden">
          <div className="space-y-px bg-black px-4 py-4 font-lato">
            <div className="mb-3 flex items-stretch">
              {socialLinks.map(({ href, label, mark }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CSF Global on ${label}`}
                  className="flex h-11 w-11 items-center justify-center border-r border-white/15 bg-secondary text-white transition-colors hover:bg-primary"
                >
                  <span
                    aria-hidden="true"
                    className="text-xs font-black lowercase leading-none"
                  >
                    {mark}
                  </span>
                </Link>
              ))}
              {youtubeChannels.map((channel, index) => (
                <Link
                  key={channel.href}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`YouTube ${channel.label}`}
                  className="flex h-11 items-center justify-center border-r border-white/15 bg-secondary px-3 text-[10px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-primary"
                >
                  YT {index + 1}
                </Link>
              ))}
              <Link
                href="/what-we-do/news-stories"
                onClick={closeMobileMenu}
                className="flex flex-1 items-center justify-center bg-primary px-3 text-center text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
              >
                News &amp; Events →
              </Link>
            </div>
            {navLinks.map(({ href, label, children }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              const isSubmenuOpen = mobileSubmenuOpen === href;

              return (
                <div key={href}>
                  <div
                    className={`flex ${isActive ? "bg-primary" : "bg-white"}`}
                  >
                    <Link
                      href={href}
                      onClick={closeMobileMenu}
                      className={`flex flex-1 items-center px-4 py-3 text-sm font-bold uppercase tracking-[0.1em] transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-black hover:bg-primary hover:text-white"
                      }`}
                    >
                      {label}
                    </Link>
                    {children && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenuOpen(isSubmenuOpen ? null : href)
                        }
                        aria-expanded={isSubmenuOpen}
                        aria-label={`${isSubmenuOpen ? "Close" : "Open"} ${label} submenu`}
                        className={`flex w-12 items-center justify-center border-l transition-colors ${
                          isActive
                            ? "border-white/30 text-white"
                            : "border-black/15 text-black hover:bg-primary hover:text-white"
                        }`}
                      >
                        <svg
                          viewBox="0 0 12 8"
                          aria-hidden="true"
                          className={`h-2 w-3 transition-transform duration-200 ${
                            isSubmenuOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path
                            d="M1 1.25 6 6.25l5-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    )}
                  </div>

                  {children && isSubmenuOpen && (
                    <div className="border-l-4 border-primary bg-secondary py-1">
                      {/* Overview Mobile Link */}
                      <Link
                        href={href}
                        onClick={closeMobileMenu}
                        className={`block border-b border-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-primary transition-colors hover:text-white ${
                          pathname === href ? "bg-primary text-white" : ""
                        }`}
                      >
                        {label} Overview →
                      </Link>

                      {/* Children Links */}
                      {children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMobileMenu}
                          className={`block border-b border-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors last:border-b-0 hover:bg-primary ${
                            pathname.startsWith(child.href) ? "bg-primary" : ""
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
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
