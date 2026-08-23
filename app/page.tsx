import DonateListItem from "@/components/DonateListItem";
import NewsCard from "@/components/NewsCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import SlideShow from "@/components/SlideShow";
import CoresCard from "@/components/home/CoresCard";
import {
  donateItems,
  gallery,
  newsData,
  partners,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-white text-black">
      <SlideShow />

      <section
        aria-label="Our approach"
        className="border-y border-white/15 bg-secondary text-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-white/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-4">
          {[
            ["01", "Since 2000", "Long-term commitment"],
            ["02", "Community-led", "Local knowledge first"],
            ["03", "Rights-based", "Inclusion without barriers"],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="flex items-center gap-4 py-5 sm:px-5 sm:py-6 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="font-afacad text-sm font-bold tracking-[0.18em] text-primary">
                {number}
              </span>
              <div>
                <p className="font-afacad text-lg font-bold sm:text-xl">
                  {title}
                </p>
                <p className="font-lato text-xs text-white/65 sm:text-sm">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="core-work-heading"
        className="relative isolate w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
      >
        <Image
          src="/images/home/background.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-[0.12]"
        />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="mb-3 font-afacad text-xs font-bold uppercase tracking-[0.24em] text-primary sm:text-sm">
                What drives us
              </p>
              <h2
                id="core-work-heading"
                className="max-w-4xl font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-secondary sm:text-5xl lg:text-6xl"
              >
                Together for Children.
                <br />
                <span className="text-primary">Together for Change.</span>
              </h2>
            </div>
            <p className="max-w-xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-black/70 lg:justify-self-end">
              We connect early intervention, inclusive education, research,
              and family support so children with disabilities can participate
              fully in their communities.
            </p>
          </div>

          <div className="grid border border-black bg-black md:grid-cols-2 lg:grid-cols-3">
            <div className="relative min-h-72 border-b border-black bg-white md:min-h-80 lg:border-r">
              <Image
                src="/images/home/1.jpg"
                alt="A child supported through CSF Global's community work"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-sm font-bold uppercase tracking-[0.16em] text-white">
                Care that starts close to home
              </div>
            </div>
            <CoresCard
              type="Service"
              title="Early Detection & Rehabilitation"
              description="We pioneer the Key Informant Method (KIM) to identify childhood disabilities early, providing grassroots clinical care, therapy, and assistive devices to prevent avoidable impairments."
            />
            <CoresCard
              type="Advocacy"
              title="Inclusive Education & Advocacy"
              description="Guided by the UNCRPD, we dismantle social barriers and champion inclusive education, focusing heavily on marginalized girls and children in remote rural areas."
            />
            <CoresCard
              type="Research"
              title="Pioneering Research & Evidence"
              description="As a leading research institution, we translate field data into critical evidence to shape national policies and author internationally endorsed program manuals."
            />
            <CoresCard
              type="Training & Learning"
              title="Family & Community Empowerment"
              description="We build resilient support networks by providing caregivers with livelihood support, establishing family self-help groups, and ensuring deep community participation."
            />
            <div className="relative min-h-72 border-t border-black bg-white md:min-h-80 lg:border-l lg:border-t-0">
              <Image
                src="/images/home/2.jpg"
                alt="Children learning together in an inclusive setting"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-sm font-bold uppercase tracking-[0.16em] text-white">
                Inclusion built together
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper title="A Vision of Inclusion" backgroundColor="primary">
        <div className="grid w-full gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="border-t border-white/50 pt-5">
            <p className="font-afacad text-5xl font-bold leading-none text-white sm:text-6xl">
              One society.
              <br />
              <span className="text-secondary">Every child.</span>
            </p>
          </div>
          <p className="font-lato text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
            Established in 2000, CSF Global is dedicated to building a
            rights-based, fully inclusive society where no child suffers from
            preventable or treatable disabilities. Guided by the UN Convention
            on the Rights of Persons with Disabilities, we bridge critical gaps
            in rural healthcare through community-based research and early
            intervention. We work alongside families, local volunteers, and
            international partners so marginalized children receive quality
            treatment, therapy, education, and the social support they need to
            participate equally in society.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our Services" backgroundColor="grey">
        <div className="flex w-full flex-col gap-8">
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-2xl font-lato text-sm leading-6 text-black/65 sm:text-base">
              Practical, evidence-led support across health, education, and
              community inclusion.
            </p>
            <Link
              href="/how-we-work/our-services"
              className="hidden border-b-2 border-primary pb-1 font-afacad text-sm font-bold uppercase tracking-[0.14em] text-secondary transition-colors hover:text-primary sm:block"
            >
              View all services
            </Link>
          </div>
          <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="w-[84vw] min-w-[280px] max-w-[360px] shrink-0 snap-start md:w-full md:max-w-none"
              >
                <ServicesCard {...service} />
              </div>
            ))}
          </div>
          <Link
            href="/how-we-work/our-services"
            className="w-full bg-secondary px-6 py-3 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:hidden"
          >
            View all services
          </Link>
        </div>
      </SectionWrapper>

      <section
        aria-label="A glimpse of our work"
        className="border-y-8 border-secondary bg-primary py-3"
      >
        <div className="mb-3 px-4 text-center font-afacad text-xs font-bold uppercase tracking-[0.28em] text-white sm:text-sm">
          In communities • In classrooms • In action
        </div>
        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee gap-2 motion-reduce:animate-none">
            {[...gallery, ...gallery].map((src, index) => (
              <Image
                key={`${src}-${index}`}
                src={src}
                alt={
                  index < gallery.length
                    ? `CSF Global community work ${index + 1}`
                    : ""
                }
                width={420}
                height={240}
                className="h-40 w-72 shrink-0 object-cover sm:h-52 sm:w-96"
              />
            ))}
          </div>
        </div>
      </section>

      <SectionWrapper title="News & Stories" backgroundColor="white">
        <div className="flex w-full flex-col gap-8">
          <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
            {newsData.slice(0, 4).map((news) => (
              <div
                key={news.id}
                className="w-[84vw] min-w-[280px] max-w-[360px] shrink-0 snap-start md:w-full md:max-w-none"
              >
                <NewsCard {...news} />
              </div>
            ))}
          </div>
          <div className="flex justify-start sm:justify-end">
            <Link
              href="/how-we-work/news-stories"
              className="bg-primary px-6 py-3 font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary"
            >
              See all news & stories →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Donate" backgroundColor="secondary">
        <div className="grid w-full gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col gap-6">
            <h3 className="max-w-xl font-afacad text-3xl font-bold leading-tight text-white sm:text-4xl">
              Help transform a child&apos;s life.
            </h3>
            <p className="max-w-xl font-lato text-base leading-8 text-white/75 sm:text-lg">
              Your donation funds medical interventions and essential
              assistive devices—from sight-restoring surgery and specialized
              wheelchairs to hearing aids, Braille books, and eyeglasses.
            </p>
            <div className="relative min-h-72 w-full border-l-8 border-primary sm:min-h-96">
              <Image
                src="/images/SlideShow/8.JPG"
                alt="A child supported by CSF Global"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-white/25 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="mb-6 font-afacad text-sm font-bold uppercase tracking-[0.2em] text-primary">
                How you can help
              </p>
              <div className="flex flex-col divide-y divide-white/15">
                {donateItems.map((item) => (
                  <DonateListItem {...item} key={item.title} />
                ))}
              </div>
            </div>
            <Link
              href="/donate"
              className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-secondary sm:w-fit"
            >
              Make a donation →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our Partners" backgroundColor="white">
        <p className="max-w-2xl font-lato text-sm leading-6 text-black/60 sm:text-base">
          Local commitment, strengthened by organizations that share our belief
          in an inclusive future.
        </p>
        <div className="mt-4 w-full overflow-hidden border-y border-black/10 py-7 sm:mt-6 sm:py-9">
          <div className="flex w-max animate-marquee items-center gap-12 motion-reduce:animate-none sm:gap-16">
            {[...partners, ...partners].map((src, index) => (
              <Image
                key={`${src}-${index}`}
                src={src}
                alt={
                  index < partners.length
                    ? `Partner organization ${index + 1}`
                    : ""
                }
                width={220}
                height={100}
                className="h-14 w-40 shrink-0 object-contain grayscale transition duration-300 hover:grayscale-0 sm:h-20 sm:w-52"
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
