"use client";

import PageHeader from "@/components/PageHeader";
import { resourceCategories, resourcesByCategory } from "@/constants/resources";
import type { ResourceCategory } from "@/constants/resources";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Resources() {
  const [activeCategory, setActiveCategory] =
    useState<ResourceCategory>("Publications");
  const activeResources = resourcesByCategory[activeCategory];

  return (
    <main className="flex w-full flex-col overflow-hidden bg-white">
      <PageHeader imageUrl="/images/wheelchair.JPG" title="Resources" />

      <section className="w-full py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[17rem_1fr] lg:gap-14 lg:px-4">
          <aside
            aria-label="Resource categories"
            className="lg:sticky lg:top-36 lg:self-start"
          >
            <p className="mb-4 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Browse by category
            </p>
            <div
              role="tablist"
              aria-label="Resource categories"
              className="bg-white"
            >
              {resourceCategories.map((category, index) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    id={`resource-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls="resource-panel"
                    onClick={() => setActiveCategory(category)}
                    className={`flex w-full items-center justify-between border-b border-black/20 px-5 py-4 text-left font-lato text-sm font-bold transition-colors last:border-b-0 focus-visible:outline-offset-[-3px] ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-white text-black hover:bg-secondary hover:text-white"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      aria-hidden="true"
                      className={isActive ? "text-white" : "text-primary"}
                    >
                      {String(resourcesByCategory[category].length).padStart(
                        2,
                        "0",
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div
            id="resource-panel"
            role="tabpanel"
            aria-labelledby={`resource-tab-${resourceCategories.indexOf(activeCategory)}`}
            className="min-w-0"
          >
            <div className="mb-8 flex flex-col gap-4 border-b-2 border-black/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Resource library
                </p>
                <h2 className="mt-2 font-afacad text-4xl font-bold text-secondary sm:text-5xl">
                  {activeCategory}
                </h2>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {activeResources.map((resource) => (
                <Link
                  key={`${activeCategory}-${resource.title}`}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-[26rem] sm:h-[28rem] lg:h-[30rem] w-full shadow-md rounded-sm overflow-hidden bg-white cursor-pointer transition-all duration-300 hover:shadow-xl"
                >
                  {/* Image Container */}
                  <div className="relative flex-1 min-h-[160px] w-full overflow-hidden">
                    <Image
                      src={resource.thumbnail}
                      alt={resource.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {/* Format Badge */}
                    <span className="absolute left-3 top-3 rounded-sm bg-primary px-2.5 py-1 font-lato text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                      {resource.format}
                    </span>
                  </div>

                  {/* Content Container */}
                  <div className="flex flex-col h-44 md:h-48 md:group-hover:h-56 items-start justify-between gap-2 p-4 sm:p-5 bg-white group-hover:bg-black transition-all duration-300 shrink-0">
                    <div className="flex flex-col gap-1.5 sm:gap-2 w-full overflow-hidden">
                      {/* Metadata Row */}
                      <div className="flex items-center justify-between font-lato text-xs font-semibold uppercase tracking-wider text-primary">
                        <span>{activeCategory}</span>
                        <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {resource.year}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg sm:text-xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300 line-clamp-2 md:line-clamp-3">
                        {resource.title}
                      </h2>

                      {/* Optional Description visible on hover grow */}
                      {resource.description && (
                        <p className="hidden md:group-hover:block font-lato text-xs text-gray-300 line-clamp-2 transition-opacity duration-300">
                          {resource.description}
                        </p>
                      )}
                    </div>

                    {/* Action Link */}
                    <span className="text-right w-full text-base sm:text-lg font-lato font-medium text-primary transition-colors duration-300">
                      View Resource &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
