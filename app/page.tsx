import SectionWrapper from "@/components/SectionWrapper";
import SlideShow from "@/components/SlideShow";
import CountUpStat from "@/components/home/CountUpStat";
import { gallery, partners } from "@/constants/data";
import { homeCoreAreas } from "@/constants/home";
import Image from "next/image";
import Link from "next/link";

const impactStats = [
  { number: 36094, description: "Eye Care Support Beneficiaries" },
  { number: 4870, description: "Children Registered under BCPR" },
  { number: 5412, description: "Received Rehabilitation Support" },
  { number: 4577, description: "Assistive Devices Enhancing Independence" },
  { number: 32373, description: "Communities Strengthened Through Training" },
];

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-white text-black">
      <SlideShow />

      <section
        aria-label="Our approach"
        className="border-y border-black/10 bg-white text-black"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-y divide-black/10 px-4 sm:grid-cols-5 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-4">
          {impactStats.map(({ number, description }) => (
            <CountUpStat
              key={number}
              number={number}
              description={description}
            />
          ))}
        </div>
      </section>

      <section
        className={`relative flex w-full items-center justify-center bg-[#E0000B]`}
      >
        <div
          className={`mx-auto flex w-full max-w-7xl flex-col items-start justify-start text-black gap-5 px-4 py-14 sm:gap-7 sm:px-6 sm:py-20 lg:gap-9 lg:px-4 lg:py-24`}
        >
          <div className="flex items-center gap-4">
            <h2
              className={`font-afacad text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:text-5xl text-white`}
            >
              About Us
            </h2>
          </div>
          <p className="font-lato text-base text-justify leading-8 text-white/90 sm:text-lg sm:leading-9">
            CSF Global is an evidence driven non-profit organization dedicated
            to building an inclusive society for children with disabilities.
            Since 2000, CSF Global has combined research, early detection, eye
            care, rehabilitation, assistive technology, inclusive education, and
            advocacy to prevent avoidable disability, strengthen communities,
            and ensure children and families have access to essential services
            and opportunities.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="core-work-heading"
        className="relative isolate w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
      >
        {/* <Image
          src="/images/home/background.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        /> */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <h2
              id="core-work-heading"
              className="max-w-4xl font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-secondary sm:text-5xl lg:text-6xl"
            >
              What We Do <br className="hidden sm:inline" />
              to Create Inclusive Communities
            </h2>
            <p className="max-w-xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-black/70 lg:justify-self-end">
              We connect early intervention, inclusive education, research, and
              family support so children with disabilities can participate fully
              in their communities.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {homeCoreAreas.map((area) => (
              <Link
                key={area.title}
                href={area.href}
                aria-label={`Learn more about ${area.title}`}
                className="group relative isolate min-h-[26rem] cursor-pointer overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-h-[32rem]"
              >
                <Image
                  src={area.image}
                  alt={area.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_15%,rgba(0,0,0,0.92)_100%)] transition-colors duration-300 group-hover:bg-black/75" />

                <div className="flex min-h-[26rem] flex-col justify-end p-5 text-white sm:p-6 lg:min-h-[32rem]">
                  <div>
                    <h3 className="font-afacad text-3xl font-bold leading-none sm:text-4xl">
                      {area.title}
                    </h3>
                    <div className="mt-5 opacity-100 transition-[opacity,transform,max-height] duration-300 md:max-h-0 md:translate-y-4 md:overflow-hidden md:opacity-0 md:group-hover:max-h-64 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:max-h-64 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                      <p className="font-lato text-sm leading-7 text-white/85 sm:text-base">
                        {area.description}
                      </p>
                      <span className="mt-5 inline-flex border-b-2 border-primary pb-1 font-lato text-xs font-bold uppercase tracking-[0.14em] text-white">
                        Learn More →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full overflow-hidden my-20">
        <div className="flex w-max animate-marquee gap-2">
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

      <SectionWrapper
        title="Help transform a child's life"
        backgroundColor="secondary"
      >
        <div className="flex w-full justify-between lg:items-end">
          <div className="max-w-3xl space-y-5">
            <p className="font-lato text-base leading-8 text-white sm:text-lg">
              Your donation funds medical interventions and essential assistive
              devices—from sight-restoring surgery and specialized wheelchairs
              to hearing aids, Braille books, and eyeglasses.
            </p>
            <p className="font-lato text-base font-light leading-8 text-white sm:text-lg">
              It also helps families access rehabilitation, inclusive education,
              and community-based support close to home. Together, these
              services give children the opportunity to learn, participate, and
              live with greater independence.
            </p>
          </div>

          <Link
            href="/donate"
            className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 font-lato text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary lg:w-auto"
          >
            Donate now →
          </Link>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title="Thank you for standing besides us!"
        backgroundColor="white"
      >
        <div className="mt-4 w-full overflow-hidden py-7 sm:mt-6 sm:py-9">
          <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16">
            {[...partners, ...partners].map((src, index) => (
              <Image
                key={`${src}-${index}`}
                src={src}
                alt={
                  index < partners.length
                    ? `Partner organization ${index + 1}`
                    : ""
                }
                width={280}
                height={128}
                className="h-20 w-48 shrink-0 object-contain sm:h-24 sm:w-60"
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
