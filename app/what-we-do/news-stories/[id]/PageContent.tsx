"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import BlockRenderer, { type BodyBlock } from "@/components/BlockRenderer";
import SectionWrapper from "@/components/SectionWrapper";

import { useParams, useRouter } from "next/navigation";

export default function NewsDetails() {
  const site = useSiteContent();
  const copy = site.app_what_we_do_news_stories_detail_page;
  const newsDetailsData = site.news.items;

  const params = useParams();
  const router = useRouter();

  // Safely extract and locate news item by ID
  const currentNewsId = params?.id;
  const currentNews = newsDetailsData.find(
    (news) => String(news.id) === currentNewsId,
  );

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      {/* Top Action Bar / Back Button */}
      <div className="flex w-full max-w-7xl items-center justify-start px-4 pt-4 sm:px-6 lg:px-4">
        <button
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 cursor-pointer text-sm sm:text-base"
        >
          {copy.text___Return}
        </button>
      </div>

      {/* News Main Content */}
      <SectionWrapper
        title={currentNews?.title || copy.text_News_Details}
        backgroundColor="white"
      >
        <div className="w-full">
          {currentNews?.body ? (
            <BlockRenderer blocks={currentNews.body as BodyBlock[]} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center w-full">
              <p className="text-gray-500 font-lato text-lg">
                {copy.text_No_news_details_available_}
              </p>
              <p className="text-gray-400 font-lato text-sm mt-1">
                {copy.text_The_requested_news_story_or_article_coul}
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
