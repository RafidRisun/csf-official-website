"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  parentActionLabel?: string;
  children?: Array<{ href: string; label: string }>;
};

export default function Navbar() {
  const site = useSiteContent();
  const copy = site.components_Navbar;
  const facebookUrl = site.facebookUrl.items;
  const youtubeChannel = site.youtubeChannels.items.at(-1);
  const socialIcons = site.socialIcons;

  const pathname = usePathname();
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState<string | null>(
    null,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(
    null,
  );

  const navLinks: NavItem[] = copy.navLinks;

  const socialLinks = [
    {
      href: facebookUrl,
      label: copy.label_Facebook,
      icon: socialIcons.facebook,
    },
    ...(youtubeChannel
      ? [
          {
            href: youtubeChannel.href,
            label: copy.text_YouTube,
            icon: socialIcons.youtube,
          },
        ]
      : []),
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
          href={copy.href__}
          className="flex h-full items-center self-stretch"
          aria-label={copy.aria_label_CSF_Global_home}
        >
          <Image
            src={copy.src__logo_png}
            alt={copy.alt_CSF_Logo}
            width={200}
            height={200}
            priority
            className="h-full w-auto object-contain"
          />
        </Link>

        <div className="hidden h-full flex-1 flex-col items-end lg:flex">
          {/* Desktop Utility Row */}
          <div className="flex h-8 w-full items-stretch justify-end font-lato text-gray-700">
            {socialLinks.map(({ href, label, icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={formatContent(
                  copy.template_CSF_Global_on__value0_,
                  { value0: label },
                )}
                className="flex h-full items-center gap-1.5 border-l border-white/15 px-3 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:outline-none"
              >
                {icon && (
                  <Image
                    src={icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                )}
                <span className="hidden xl:inline">{label}</span>
              </Link>
            ))}
            <Link
              href={copy.href__what_we_do_news_stories}
              className="flex h-full items-center bg-primary px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none xl:px-5"
            >
              {copy.text_News___Events__}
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
                  onMouseEnter={() =>
                    children?.length && setDesktopSubmenuOpen(href)
                  }
                  onMouseLeave={() =>
                    children?.length && setDesktopSubmenuOpen(null)
                  }
                  onFocus={() =>
                    children?.length && setDesktopSubmenuOpen(href)
                  }
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setDesktopSubmenuOpen(null);
                    }
                  }}
                  className="relative flex h-full items-center"
                >
                  <Link
                    href={href}
                    aria-haspopup={children?.length ? "true" : undefined}
                    aria-expanded={children?.length ? isSubmenuOpen : undefined}
                    onClick={() => setDesktopSubmenuOpen(null)}
                    className={`flex h-full items-center justify-center gap-2 px-3 text-xs font-regular uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none xl:px-5 xl:text-sm ${
                      isActive ? "bg-black text-white" : ""
                    }`}
                  >
                    {label}
                    {!!children?.length && (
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
                  {!!children?.length && (
                    <div
                      aria-label={formatContent(
                        copy.template__value0__submenu,
                        { value0: label },
                      )}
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
            aria-label={copy.aria_label_Toggle_Navigation_Menu}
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
              {socialLinks.map(({ href, label, icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={formatContent(
                    copy.template_CSF_Global_on__value0_,
                    { value0: label },
                  )}
                  className="flex h-11 w-11 items-center justify-center border-r border-white/15 bg-secondary text-white transition-colors hover:bg-primary"
                >
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  )}
                </Link>
              ))}
              <Link
                href={copy.href__what_we_do_news_stories}
                onClick={closeMobileMenu}
                className="flex flex-1 items-center justify-center bg-primary px-3 text-center text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
              >
                {copy.text_News___Events__}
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
                    {!!children?.length && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenuOpen(isSubmenuOpen ? null : href)
                        }
                        aria-expanded={isSubmenuOpen}
                        aria-label={formatContent(
                          copy.template__value0___value1__submenu,
                          {
                            value0: isSubmenuOpen
                              ? copy.closeLabel
                              : copy.openLabel,
                            value1: label,
                          },
                        )}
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

                  {!!children?.length && isSubmenuOpen && (
                    <div className="border-l-4 border-primary bg-secondary py-1">
                      {/* Overview Mobile Link */}
                      <Link
                        href={href}
                        onClick={closeMobileMenu}
                        className={`block border-b border-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-primary transition-colors hover:text-white ${
                          pathname === href ? "bg-primary text-white" : ""
                        }`}
                      >
                        {label}
                        {copy.text_Overview__}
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
