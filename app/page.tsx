import { getSiteContent } from "@/sanity/lib/content";
import { formatContent } from "@/sanity/lib/format";
import SectionWrapper from "@/components/SectionWrapper";
import SlideShow from "@/components/SlideShow";
import ImpactVideoCards from "@/components/home/ImpactVideoCards";
import { getYouTubeVideoId } from "@/lib/youtube";
import CountUpStat from "@/components/home/CountUpStat";
import PartnerLogos from "@/components/PartnerLogos";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function Home() {
  const site = await getSiteContent();
  const copy = site.app_page;
  const impactStories = site.app_page_impact_stories;
  const impactVideoCopy = site.homeImpactVideos;
  const videos = impactVideoCopy.items.flatMap(({ youtubeUrl, ...video }) => {
    const id = getYouTubeVideoId(youtubeUrl);
    return id && video.title.trim() ? [{ ...video, id }] : [];
  });
  const youtubeChannel = site.youtubeChannels.items[0]?.href;
  const gallery = site.gallery.items;
  const partners = site.partners.items;
  const homeCoreAreas = site.homeCoreAreas.items;
  const impactStats = copy.impactStats;

  return (
    <main className="w-full overflow-x-hidden bg-white text-black">
      <SlideShow />

      <section
        aria-label={copy.aria_label_Our_approach}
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
              {copy.text_About_Us}
            </h2>
          </div>
          <p className="whitespace-pre-line font-lato text-base text-justify leading-8 text-white/90 sm:text-lg sm:leading-9">
            {copy.text_CSF_Global_is_an_evidence_driven_non_pro}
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
              {copy.text_What_We_Do.trimEnd()}{" "}
              <span className="sm:block">
                {copy.text_to_Create_Inclusive_Communities}
              </span>
            </h2>
            <p className="max-w-xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-black/70 lg:justify-self-end">
              {copy.text_We_connect_early_intervention__inclusive}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {homeCoreAreas.map((area) => (
              <Link
                key={area.title}
                href={area.href}
                aria-label={formatContent(
                  copy.template_Learn_more_about__value0_,
                  { value0: area.title },
                )}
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
                        {copy.text_Learn_More__}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {videos.length > 0 && (
        <section
          aria-labelledby="impact-stories-heading"
          className="mb-14 bg-[#F5F5F5] py-14 sm:mb-20 sm:py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
            <p className="font-afacad text-sm font-bold tracking-[0.14em] text-primary uppercase">
              {impactStories.text_Our_Impact}
            </p>
            <h2
              id="impact-stories-heading"
              className="mt-1 font-afacad text-4xl leading-tight font-bold text-secondary sm:text-5xl"
            >
              {impactStories.title_Stories_Behind_the_Numbers}
            </h2>
            {impactStories.text_Description && (
              <p className="mt-3 font-lato text-base leading-7 text-black/70">
                {impactStories.text_Description}
              </p>
            )}
            <div className="mt-8">
              <ImpactVideoCards
                videos={videos}
                playLabel={impactVideoCopy.template_Play_video}
                closeLabel={impactVideoCopy.aria_label_Close_video}
                watchLabel={impactVideoCopy.text_Watch_on_YouTube}
              />
            </div>
            {youtubeChannel && impactVideoCopy.text_Explore_More_Stories && (
              <Link
                href={youtubeChannel}
                className="mt-8 inline-flex items-center gap-2 border-b-2 border-primary pb-1 font-lato text-sm font-bold text-secondary hover:text-primary"
              >
                {impactVideoCopy.text_Explore_More_Stories}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>
      )}

      <div className="mb-20 w-full overflow-hidden">
        <div className="flex w-max animate-marquee gap-2">
          {[...gallery, ...gallery].map((src, index) => (
            <Image
              key={`${src}-${index}`}
              src={src}
              alt={
                index < gallery.length
                  ? formatContent(
                      copy.template_CSF_Global_community_work__value0_,
                      { value0: index + 1 },
                    )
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
        title={copy.title_Help_transform_a_child_s_life}
        backgroundColor="secondary"
      >
        <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <p className="font-lato text-base leading-8 text-white sm:text-lg">
              {copy.text_Your_donation_funds_medical_intervention}
            </p>
            {copy.text_It_also_helps_families_access_rehabilita && (
              <p className="font-lato text-base font-light leading-8 text-white sm:text-lg">
                {copy.text_It_also_helps_families_access_rehabilita}
              </p>
            )}
          </div>

          <Link
            href={copy.href__donate}
            className="inline-flex w-full shrink-0 items-center justify-center bg-primary px-8 py-4 font-lato text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-secondary sm:w-fit"
          >
            {copy.text_Donate_now__}
          </Link>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title={copy.title_Thank_you_for_standing_beside_us_}
        backgroundColor="white"
      >
        <PartnerLogos
          partners={partners}
          fallbackLabel={copy.template_Partner_organization__value0_}
          variant="marquee"
        />
      </SectionWrapper>
    </main>
  );
}
