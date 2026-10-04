"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import NewsCard from "@/components/NewsCard";
import SectionWrapper from "@/components/SectionWrapper";

export default function NewsAndStories() {
  const site = useSiteContent();
  const copy = site.app_what_we_do_news_stories_page;
  const newsData = site.news.items;

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper title={copy.title_News___Stories} backgroundColor="white">
        {/* Intro Section */}
        <div className="mb-10 grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              {copy.text_Amplifying_Voices___Sharing_Our_Journey}
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>{copy.text_Stay_connected_with_the_latest_updates__}</p>
            <p className="text-sm text-gray-600 sm:text-base">
              {copy.text_Explore_media_coverage__milestones__and_}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full items-stretch">
          {newsData.map((news) => (
            <NewsCard
              key={news.id}
              id={news.id}
              image={news.image}
              date={news.date}
              title={news.title}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
