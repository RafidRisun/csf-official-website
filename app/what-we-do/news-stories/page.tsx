"use client";

import NewsCard from "@/components/NewsCard";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData } from "@/constants/data";

export default function NewsAndStories() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper title="News & Stories" backgroundColor="grey">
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
