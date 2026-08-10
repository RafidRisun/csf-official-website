"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/who-we-are", label: "Who We Are" },
    { href: "/how-we-work", label: "How We Work" },
    { href: "/work-with-us", label: "Work With Us" },
    { href: "/resources", label: "Resources" },
  ];
  const aboutUsLinks = [
    { href: "/our-people", label: "Our People" },
    { href: "/our-history", label: "Our History" },
    { href: "/where-we-work", label: "Where We Work" },
    { href: "/our-network", label: "Our Network" },
  ];
  const howWeWorkLinks = [
    { href: "/our-services", label: "Our Services" },
    { href: "/news-stories", label: "News & Stories" },
    { href: "/our-research", label: "Our Research" },
    { href: "/assistive-devices", label: "Assistive Devices" },
  ];
  const workWithUsLinks = [
    { href: "/donate", label: "Donate" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/internship", label: "Internship" },
  ];
  return (
    <nav className="flex flex-col w-full bg-white items-center sticky top-0 z-50 shadow-md">
      <div className="flex w-full max-w-7xl justify-between">
        <Link href="/">
          <Image
            src="/logo.png"
            alt="CSF Logo"
            width={200}
            height={200}
            className="h-23 w-auto object-contain"
          />
        </Link>
        <div className="flex items-center justify-center text-black font-lato font-light">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 ${
                pathname === href ? "bg-black text-white font-medium" : ""
              } hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      {pathname === "/who-we-are" && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {aboutUsLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      {pathname === "/how-we-work" && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {howWeWorkLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      {pathname === "/work-with-us" && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {workWithUsLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
