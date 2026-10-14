import Image from "next/image";
import { formatContent } from "@/sanity/lib/format";
import type { Partner } from "@/sanity/content/partners";
import { partnerWebsite } from "@/sanity/lib/partner-website";

type Props = {
  partners: Partner[];
  fallbackLabel: string;
  variant?: "grid" | "marquee";
};

export default function PartnerLogos({
  partners,
  fallbackLabel,
  variant = "grid",
}: Props) {
  const visiblePartners = partners.filter((partner) => partner.logo);
  if (!visiblePartners.length) return null;
  const marquee = variant === "marquee";

  function renderLogo(partner: Partner, index: number, duplicate = false) {
    const href = partnerWebsite(partner.href);
    const className = marquee
      ? "group flex h-20 w-48 shrink-0 items-center justify-center sm:h-24 sm:w-60"
      : "group flex min-h-36 min-w-0 items-center justify-center bg-white p-6";
    const logo = (
      <Image
        src={partner.logo}
        alt={
          duplicate
            ? ""
            : partner.name ||
              formatContent(fallbackLabel, { value0: index + 1 })
        }
        width={marquee ? 280 : 220}
        height={marquee ? 128 : 130}
        className={
          marquee
            ? "h-20 w-48 object-contain sm:h-24 sm:w-60"
            : "max-h-24 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
        }
      />
    );
    return href ? (
      <a
        key={`${partner.logo}-${index}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={duplicate ? -1 : undefined}
        className={`${className} cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`}
      >
        {logo}
      </a>
    ) : (
      <div key={`${partner.logo}-${index}`} className={className}>
        {logo}
      </div>
    );
  }

  if (marquee) {
    return (
      <div className="group/partners mt-4 w-full overflow-hidden py-7 sm:mt-6 sm:py-9">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] group-has-[:focus-visible]/partners:w-full group-has-[:focus-visible]/partners:animate-none">
          {[false, true].map((duplicate) => (
            <div
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={`flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 ${duplicate ? "group-has-[:focus-visible]/partners:hidden" : "group-has-[:focus-visible]/partners:w-full group-has-[:focus-visible]/partners:flex-wrap group-has-[:focus-visible]/partners:justify-center group-has-[:focus-visible]/partners:pr-0"}`}
            >
              {visiblePartners.map((partner, index) =>
                renderLogo(partner, index, duplicate),
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-2 gap-px border border-black/15 bg-black/15 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {visiblePartners.map((partner, index) => renderLogo(partner, index))}
    </div>
  );
}
