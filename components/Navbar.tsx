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
    { href: "/work-with-us/donate", label: "Donate" },
    { href: "/work-with-us/volunteer", label: "Volunteer" },
    { href: "/work-with-us/internship", label: "Internship" },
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
                (href === "/" ? pathname === "/" : pathname.startsWith(href))
                  ? "bg-black text-white font-medium"
                  : ""
              } hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      {pathname.includes("who-we-are") && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {aboutUsLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 ${
                pathname.startsWith(href)
                  ? "bg-primary text-white font-medium"
                  : ""
              } hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      {pathname.includes("how-we-work") && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {howWeWorkLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 ${
                pathname.startsWith(href)
                  ? "bg-primary text-white font-medium"
                  : ""
              } hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      {pathname.includes("work-with-us") && (
        <div className="flex w-full h-18 max-w-7xl justify-end text-black font-lato font-light">
          {workWithUsLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-center h-full px-6 ${
                pathname.startsWith(href)
                  ? "bg-primary text-white font-medium"
                  : ""
              } hover:bg-primary hover:text-white transition-colors duration-300 font-lato font-light`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
