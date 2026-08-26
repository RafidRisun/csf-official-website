"use client";

import NewsCard from "@/components/NewsCard";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData } from "@/constants/data";

export default function NewsAndStories() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper title="News & Stories" backgroundColor="white">
        {/* Intro Section */}
        <div className="mb-10 grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              Amplifying Voices & Sharing Our Journey
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>
              Stay connected with the latest updates, community events, and
              international advocacy efforts from CSF Global. From celebrating
              international awareness days to leading accessibility petitions
              and hosting global research conventions, our stories reflect our
              ongoing commitment to inclusion and healthcare equity.
            </p>
            <p className="text-sm text-gray-600 sm:text-base">
              Explore media coverage, milestones, and stories from the field
              that highlight our work alongside local communities, youth
              volunteers, and international partners across Bangladesh and
              beyond.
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
