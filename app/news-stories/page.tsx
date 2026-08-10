"use client";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function NewsAndStories() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="News & Stories" backgroundColor="grey">
        <div className="grid grid-cols-3 gap-2 w-full">
          {newsData.map((news, index) => (
            <NewsCard
              key={index}
              url={news.url}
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
