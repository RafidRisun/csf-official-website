import { contactDetails, facebookUrl, youtubeChannels } from "@/constants/site";
import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/resources", label: "Resources" },
  { href: "/work-with-us", label: "Work With Us" },
  { href: "/donate", label: "Donate" },
  { href: "/stay-connected", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-black font-lato text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_0.8fr_1.6fr_0.8fr] md:py-14 lg:px-4">
        <div className="flex flex-col items-start gap-2">
          <Link href="/" aria-label="CSF Global home" className="inline-block">
            <Image
              src="/logo.png"
              alt="CSF Global logo"
              width={112}
              height={112}
              className="h-20 w-20 object-contain"
            />
          </Link>
          <span className="text-lg font-bold uppercase tracking-[0.14em] text-primary mt-2">
            CSF Global
          </span>
          <p className="max-w-xs text-sm leading-6 text-white/65">
            Enabling Children, Empowering People
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
            Explore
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
            Contact
          </h2>
          <address className="mt-5 not-italic text-sm leading-6 text-white/75">
            <p className="max-w-md text-white">{contactDetails.address}</p>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2">
              <dt className="font-bold text-white">Tel:</dt>
              <dd>
                <a
                  href={contactDetails.telephoneHref}
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {contactDetails.telephone}
                </a>
              </dd>
              <dt className="font-bold text-white">Cell:</dt>
              <dd>
                <a
                  href={contactDetails.cellHref}
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {contactDetails.cell}
                </a>
              </dd>
              <dt className="font-bold text-white">Fax:</dt>
              <dd>{contactDetails.fax}</dd>
              <dt className="font-bold text-white">Email:</dt>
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
            Follow Us
          </h2>
          <div className="mt-5 flex flex-col items-start gap-3">
            <Link
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-white/25 pb-1 text-sm font-bold transition-colors hover:border-primary hover:text-primary focus-visible:text-primary focus-visible:outline-none"
            >
              Facebook
            </Link>

            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className="border-b border-white/25 pb-1 text-sm font-bold transition-colors hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary focus-visible:outline-none"
              >
                YouTube
              </button>
              <div className="invisible absolute top--10 left-0 z-10 mb-2 min-w-40 border-l-2 border-primary bg-white opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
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
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-xs text-white/45 sm:px-6 lg:px-4">
          © {new Date().getFullYear()} CSF Global. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
