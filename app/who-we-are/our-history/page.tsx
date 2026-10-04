import { getSiteContent } from "@/sanity/lib/content";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";

import Image from "next/image";
import Link from "next/link";

export default async function OurHistory() {
  const site = await getSiteContent();
  const copy = site.app_who_we_are_our_history_page;
  const milestones = site.milestones.items;
  const historyThemes = copy.historyThemes;

  return (
    <main className="flex w-full flex-col overflow-hidden bg-white text-black">
      <PageHeader
        imageUrl={copy.imageUrl__images_SlideShow_3_jpg}
        imagePosition="center 45%"
        title={copy.title_Our_History}
      />

      <section
        aria-labelledby="history-introduction"
        className="w-full bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16 lg:px-4">
          <div className="border-t-8 border-primary p-6 text-white sm:p-8">
            <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-black/65">
              {copy.text_Our_journey}
            </p>
            <p className="mt-5 font-afacad text-6xl font-bold leading-[0.8] tracking-[-0.05em] text-primary sm:text-7xl">
              {copy.text_2000}
              <span className="block text-black">{copy.text___Today}</span>
            </p>
            <div className="mt-8 grid grid-cols-2 border-t border-white/20 pt-5 font-lato">
              <div>
                <p className="text-3xl font-bold text-primary">{copy.text_9}</p>
                <p className="mt-1 text-xs text-black/80">
                  {copy.text_Milestone_periods}
                </p>
              </div>
              <div className="border-l border-white/20 pl-5">
                <p className="text-3xl font-bold text-primary">{copy.text_4}</p>
                <p className="mt-1 text-xs text-black/80">
                  {copy.text_Countries_connected}
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {copy.text_From_research_to_lasting_systems}
            </p>
            <h2
              id="history-introduction"
              className="mt-3 max-w-3xl font-afacad text-4xl font-bold leading-tight text-secondary sm:text-5xl lg:text-6xl"
            >
              {copy.text_A_quarter_century_of_evidence__care__and}
            </h2>
            <div className="mt-7 max-w-3xl space-y-5 font-lato text-base leading-8 text-black/70 sm:text-lg">
              <p>{copy.text_CSF_Global_began_by_mapping_childhood_bl}</p>
              <p>{copy.text_What_started_as_a_focused_pediatric_eye_}</p>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper title="" backgroundColor="secondary">
        {/* Interactive Vertical Timeline Roadmap */}
        <div className="relative my-8 w-full max-w-5xl mx-auto px-2">
          {/* Central Vertical Line (Left aligned on mobile, centered on md+) */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-primary/40 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.period}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 top-1.5 z-10 -translate-x-1/2 rounded-full border-4 border-secondary bg-primary p-1.5 md:left-1/2">
                    <div className="h-2.5 w-2.5 rounded-full bg-white" />
                  </div>

                  {/* Content Box */}
                  <div className="ml-10 w-[calc(100%-2.5rem)] md:ml-0 md:w-1/2 md:px-8">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-white/10 sm:p-6">
                      <span className="inline-block rounded-md bg-primary px-3 py-1 font-afacad text-sm font-bold tracking-wider text-white">
                        {item.period}
                      </span>
                      <ul className="mt-3 space-y-2 font-lato text-sm text-white/85 sm:text-base">
                        {item.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      <section
        aria-labelledby="history-meaning"
        className="w-full bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="relative min-h-[24rem] overflow-hidden bg-black">
              <Image
                src={copy.src__images_what_we_do_research_jpg}
                alt={copy.alt_CSF_Global_team_members_carrying_ou}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <p className="absolute bottom-0 left-0 max-w-lg border-l-8 border-primary p-6 font-afacad text-3xl font-bold leading-tight text-white sm:p-8 sm:text-4xl">
                {copy.text_Evidence_first_}
                <br />
                {copy.text_People_always_}
              </p>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {copy.text_What_the_timeline_reveals}
                </p>
                <h2
                  id="history-meaning"
                  className="mt-3 font-afacad text-4xl font-bold leading-tight text-secondary sm:text-5xl"
                >
                  {copy.text_Growth_with_a_consistent_purpose}
                </h2>
                <p className="mt-5 max-w-2xl font-lato text-base leading-8 text-black/65 sm:text-lg">
                  {copy.text_The_scale_and_geography_of_the_work_have}
                </p>
              </div>

              <div className="mt-8 grid gap-px border border-black/15 bg-black/15 sm:grid-cols-3">
                {historyThemes.map((theme) => (
                  <div key={theme.number} className="bg-white p-5 sm:p-6">
                    <span className="font-lato text-xs font-bold tracking-[0.18em] text-primary">
                      {theme.number}
                    </span>
                    <h3 className="mt-4 font-afacad text-xl font-bold leading-tight text-secondary">
                      {theme.title}
                    </h3>
                    <p className="mt-3 font-lato text-sm leading-6 text-black/60">
                      {theme.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={copy.href__what_we_do}
                  className="bg-primary px-7 py-4 text-center font-lato text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-secondary"
                >
                  {copy.text_Explore_what_we_do__}
                </Link>
                <Link
                  href={copy.href__who_we_are_our_people}
                  className="border border-secondary px-7 py-4 text-center font-lato text-sm font-bold uppercase tracking-[0.12em] text-secondary transition-colors hover:bg-secondary hover:text-white"
                >
                  {copy.text_Meet_our_people}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
