import SectionWrapper from "@/components/SectionWrapper";
import Image from "next/image";
import Link from "next/link";

const milestones = [
  {
    year: "2000",
    title: "Research roots in childhood blindness",
    description:
      "CSF began with field research across Bangladesh, building an evidence base for children who had long been overlooked by mainstream services.",
  },
  {
    year: "2008",
    title: "A wider disability lens",
    description:
      "The organization expanded beyond eye health to support children with disabilities through rehabilitation, referral pathways, and family-centered care.",
  },
  {
    year: "2014",
    title: "Evidence that changes systems",
    description:
      "The Key Informant Method and national registers strengthened early identification, helping communities find children sooner and plan smarter services.",
  },
  {
    year: "Today",
    title: "A network built for inclusion",
    description:
      "CSF Global continues to combine research, service delivery, and local partnerships to reduce preventable impairment and expand opportunity.",
  },
];

export default function OurHistory() {
  return (
    <div className="flex flex-col items-center w-full bg-white text-black overflow-hidden">
      {/* History Overview Section */}
      <SectionWrapper title="Our History" backgroundColor="white">
        <div className="grid w-full gap-8 lg:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="flex flex-col gap-6 lg:gap-8">
            <div className="space-y-4">
              <p className="max-w-2xl font-lato text-base sm:text-lg leading-relaxed sm:leading-8 text-justify text-black/80">
                From a focused research initiative in 2000 to a broad,
                rights-based organization today, CSF Global has grown by staying
                close to communities and close to the evidence. That combination
                shaped a model of care that is practical, inclusive, and
                grounded in long-term impact.
              </p>
              <p className="max-w-2xl font-lato text-base sm:text-lg leading-relaxed sm:leading-8 text-justify text-black/80">
                The visual timeline tells part of that story: milestones,
                movement, and the steady expansion from district-level research
                to national and international influence. The same red thread
                that appears in our identity continues to run through the work
                itself, connecting data, families, and action.
              </p>
            </div>

            {/* Foundation and Direction Highlights */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-primary/15 bg-accent p-5">
                <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                  Foundation
                </p>
                <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/80">
                  Built on field research, service delivery, and a commitment to
                  making childhood disability visible.
                </p>
              </div>
              <div className="rounded-sm border border-primary/15 bg-accent p-5">
                <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                  Direction
                </p>
                <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/80">
                  Guided by evidence, strengthened by partnership, and designed
                  for long-term inclusion.
                </p>
              </div>
            </div>

            {/* Navigation CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/who-we-are/our-people"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-5 sm:px-6 py-3 font-afacad text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-secondary"
              >
                Meet Our People
              </Link>
              <Link
                href="/who-we-are/our-network"
                className="inline-flex items-center justify-center rounded-sm border border-primary px-5 sm:px-6 py-3 font-afacad text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
              >
                Explore Our Network
              </Link>
            </div>
          </div>

          {/* Timeline Graphic Container */}
          <div className="relative overflow-hidden rounded-sm border border-black/10 bg-accent p-5 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            <div className="absolute left-0 top-0 h-1 w-full bg-primary" />
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4">
              <div>
                <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                  Timeline
                </p>
                <h2 className="mt-1 sm:mt-2 font-afacad text-xl sm:text-2xl font-bold text-black">
                  A story of steady expansion
                </h2>
              </div>
              <div className="rounded-full bg-primary/10 px-3 sm:px-4 py-1.5 sm:py-2 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                2000 - Present
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <Image
                src="/svg/history.svg"
                alt="CSF Global history timeline illustration"
                width={809}
                height={1092}
                priority
                className="h-auto w-full max-w-xs sm:max-w-md object-contain"
              />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Key Milestones Section */}
      <SectionWrapper title="Milestones" backgroundColor="grey">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((milestone, index) => (
            <article
              key={milestone.year}
              className="flex h-full flex-col rounded-sm border border-black/10 bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-primary flex-shrink-0" />
                <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                  {milestone.year}
                </p>
              </div>
              <h3 className="mt-4 font-afacad text-xl sm:text-2xl font-bold leading-tight text-black">
                {milestone.title}
              </h3>
              <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/75">
                {milestone.description}
              </p>
              <div className="mt-6 flex flex-1 items-end">
                <span className="inline-flex items-center rounded-full bg-accent px-4 py-1.5 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* Why The Timeline Matters Section */}
      <SectionWrapper title="Why The Timeline Matters" backgroundColor="white">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-sm bg-primary p-6 sm:p-8 text-white shadow-[0_16px_40px_rgba(236,27,35,0.24)]">
            <p className="font-afacad text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-white/85">
              Theme
            </p>
            <h2 className="mt-3 font-afacad text-2xl sm:text-3xl font-bold leading-tight">
              Evidence first, people always.
            </h2>
            <p className="mt-4 sm:mt-5 font-lato text-base sm:text-lg leading-relaxed text-white/90">
              Our history is not just a sequence of dates. It is a record of how
              the organization learned, adapted, and widened its impact while
              staying committed to children and families who need support the
              most.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-primary/15 bg-accent p-5 sm:p-6">
              <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                Research
              </p>
              <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/80">
                Each milestone reflects a shift from isolated projects to a
                durable evidence base that can guide programs at scale.
              </p>
            </div>
            <div className="rounded-sm border border-primary/15 bg-accent p-5 sm:p-6">
              <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                Inclusion
              </p>
              <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/80">
                The timeline also marks the growth of community-led,
                rights-based support for children and families.
              </p>
            </div>
            <div className="rounded-sm border border-primary/15 bg-accent p-5 sm:p-6 sm:col-span-2">
              <p className="font-afacad text-sm font-bold uppercase tracking-[0.24em] text-primary">
                Continuity
              </p>
              <p className="mt-3 font-lato text-sm sm:text-base leading-relaxed text-black/80">
                What began as a focused response to childhood blindness has
                become a broader commitment to disability-inclusive development
                across Bangladesh and beyond.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
