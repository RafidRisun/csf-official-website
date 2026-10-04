"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import React from "react";

// ==========================================
// 1. Block Type Definitions
// ==========================================

export type HeadingBlock = {
  type: "heading";
  level: 1 | 2 | 3 | 4 | 5 | 6;
  content: string;
};

export type ParagraphBlock = {
  type: "paragraph";
  content: string;
};

export type CalloutBlock = {
  type: "callout";
  variant?: "info" | "warning" | "success";
  title?: string;
  content: string;
};

export type ListBlock = {
  type: "list";
  format?: "bullet" | "numbered";
  items: string[];
};

export type QuoteBlock = {
  type: "quote";
  quoteText: string;
  author?: string;
};

export type ImageBlock = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type VideoBlock = {
  type: "video";
  url: string; // YouTube embed URL or standard watch URL
  title?: string;
  caption?: string;
};

// Discriminated Union representing any valid body block
export type BodyBlock =
  | HeadingBlock
  | ParagraphBlock
  | CalloutBlock
  | ListBlock
  | QuoteBlock
  | ImageBlock
  | VideoBlock;

interface BlockRendererProps {
  blocks: BodyBlock[];
  className?: string;
}

// ==========================================
// 2. Component Implementation
// ==========================================

export default function BlockRenderer({
  blocks,
  className = "",
}: BlockRendererProps) {
  const site = useSiteContent();
  const copy = site.components_BlockRenderer;

  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            // Dynamically assign heading tag (h1, h2, h3, etc.)
            const HeadingTag =
              `h${block.level}` as keyof React.JSX.IntrinsicElements;

            // Tailor heading sizes based on the level
            const headingClasses: Record<number, string> = {
              1: "text-3xl font-extrabold text-gray-900 mt-10 mb-4",
              2: "text-2xl font-bold text-gray-900 mt-8 mb-4",
              3: "text-xl font-semibold text-gray-900 mt-6 mb-3",
              4: "text-lg font-semibold text-gray-800 mt-4 mb-2",
              5: "text-base font-semibold text-gray-800 mt-4 mb-2",
              6: "text-sm font-semibold text-gray-700 mt-2 mb-1",
            };

            return (
              <HeadingTag
                key={index}
                className={headingClasses[block.level] || headingClasses[2]}
              >
                {block.content}
              </HeadingTag>
            );
          }

          case "paragraph":
            return (
              <p
                key={index}
                className="text-gray-700 leading-relaxed text-base"
              >
                {block.content}
              </p>
            );

          case "callout": {
            const variantStyles = {
              info: "bg-red-50 border-red-600 text-gray-800",
              warning: "bg-amber-50 border-amber-500 text-amber-900",
              success: "bg-emerald-50 border-emerald-500 text-emerald-900",
            };

            const style = variantStyles[block.variant || "info"];

            return (
              <div
                key={index}
                className={`p-4 border-l-4 rounded-r-md my-4 ${style}`}
              >
                {block.title && (
                  <h4 className="font-semibold text-base mb-1">
                    {block.title}
                  </h4>
                )}
                <p className="text-sm leading-normal">{block.content}</p>
              </div>
            );
          }

          case "list": {
            const ListTag = block.format === "numbered" ? "ol" : "ul";
            const listStyle =
              block.format === "numbered"
                ? "list-decimal pl-6 space-y-2 text-gray-700"
                : "list-disc pl-6 space-y-2 text-gray-700";

            return (
              <ListTag key={index} className={listStyle}>
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "quote":
            return (
              <blockquote
                key={index}
                className="italic border-l-4 border-gray-300 pl-4 py-1 my-6 text-gray-600"
              >
                <p className="text-lg">
                  {copy.text__}
                  {block.quoteText}
                  {copy.text___2}
                </p>
                {block.author && (
                  <footer className="mt-2 text-sm font-semibold text-gray-800 not-italic">
                    {copy.text___3}
                    {block.author}
                  </footer>
                )}
              </blockquote>
            );

          case "image":
            return (
              <figure key={index} className="my-8 flex flex-col items-center">
                <div className="relative w-full flex justify-center max-h-[450px] overflow-hidden">
                  {/* Dynamic editorial sources may not be compatible with the Image allowlist. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={block.src}
                    alt={block.alt}
                    className="w-auto h-full max-h-[450px] object-contain rounded-lg"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-2.5 text-center text-sm text-gray-500 italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "video": {
            // Helper to ensure we get a valid YouTube embed URL
            const getEmbedUrl = (url: string) => {
              if (url.includes("embed/")) return url;
              const videoId =
                url.split("v=")[1]?.split("&")[0] || url.split("/").pop();
              return `https://www.youtube.com/embed/${videoId}`;
            };

            return (
              <figure
                key={index}
                className="my-8 flex flex-col items-center w-full"
              >
                <div className="relative w-full aspect-video overflow-hidden border border-black/15 bg-black">
                  <iframe
                    src={getEmbedUrl(block.url)}
                    title={block.title || copy.text_YouTube_video_player}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full border-0"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-2.5 text-center text-sm text-gray-500 italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          default: {
            return null;
          }
        }
      })}
    </div>
  );
}
