"use client";
import SectionWrapper from "@/components/SectionWrapper";
import BlockRenderer from "@/components/BlockRenderer";
import React from "react";
import { newsDetailsData } from "@/constants/news";
import { useParams, useRouter } from "next/navigation";

export default function NewsDetails() {
  // Select the active service (e.g., the first service or pass props for selected service)
  const currentNewsId = useParams().id; // Assuming the service ID is passed as a route parameter
  const currentNews = newsDetailsData.find(
    (service) => service.id === currentNewsId,
  );

  const router = useRouter();

  return (
    <div className="flex flex-col items-center w-full bg-white">
      <div className="flex w-full items-center justify-start pt-4 max-w-7xl">
        <button
          onClick={() => router.back()}
          className="px-4 py-2 bg-primary text-white font-lato font-bold cursor-pointer hover:bg-secondary transition-colors duration-300"
        >
          Return
        </button>
      </div>
      <SectionWrapper
        title={currentNews?.title || "News Details"}
        backgroundColor="white"
      >
        {currentNews?.body ? (
          <BlockRenderer blocks={currentNews.body as any} />
        ) : (
          <p className="text-gray-500">No news details available.</p>
        )}
      </SectionWrapper>
    </div>
  );
}
