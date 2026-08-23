"use client";

import BlockRenderer, { type BodyBlock } from "@/components/BlockRenderer";
import SectionWrapper from "@/components/SectionWrapper";
import { newsDetailsData } from "@/constants/news";
import { useParams, useRouter } from "next/navigation";

export default function NewsDetails() {
  const params = useParams();
  const router = useRouter();

  // Safely extract and locate news item by ID
  const currentNewsId = params?.id;
  const currentNews = newsDetailsData.find((news) => news.id === currentNewsId);

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      {/* Top Action Bar / Back Button */}
      <div className="flex w-full max-w-7xl items-center justify-start px-4 pt-4 sm:px-6 lg:px-4">
        <button
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 cursor-pointer text-sm sm:text-base"
        >
          ← Return
        </button>
      </div>

      {/* News Main Content */}
      <SectionWrapper
        title={currentNews?.title || "News Details"}
        backgroundColor="white"
      >
        <div className="w-full">
          {currentNews?.body ? (
            <BlockRenderer blocks={currentNews.body as BodyBlock[]} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center w-full">
              <p className="text-gray-500 font-lato text-lg">
                No news details available.
              </p>
              <p className="text-gray-400 font-lato text-sm mt-1">
                The requested news story or article could not be found.
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
