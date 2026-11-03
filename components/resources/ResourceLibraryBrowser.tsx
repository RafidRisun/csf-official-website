"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import ResourceCard from "@/components/ResourceCard";
import PublicationLinks from "./PublicationLinks";
import type { ResourceCollection } from "@/constants/resources";
import { useState } from "react";

type ResourceLibraryBrowserProps = {
  categories: ResourceCollection[];
  idPrefix: string;
};

export default function ResourceLibraryBrowser({
  categories,
  idPrefix,
}: ResourceLibraryBrowserProps) {
  const site = useSiteContent();
  const copy = site.components_resources_ResourceLibraryBrowser;

  const [activeSlug, setActiveSlug] = useState(categories[0]?.slug ?? "");
  const activeCategory =
    categories.find((category) => category.slug === activeSlug) ??
    categories[0];

  if (!activeCategory) {
    return (
      <p className="border-l-4 border-primary bg-red-50 p-5 font-lato text-sm text-black/70">
        {copy.text_No_resource_categories_are_available_yet}
      </p>
    );
  }

  const activeIndex = categories.findIndex(
    (category) => category.slug === activeCategory.slug,
  );

  return (
    <div className="grid w-full gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
      <aside
        aria-label={copy.aria_label_Resource_categories}
        className="lg:sticky lg:top-36 lg:self-start"
      >
        <p className="mb-4 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
          {copy.text_Browse_by_category}
        </p>
        <div
          role="tablist"
          aria-label={copy.aria_label_Resource_categories}
          className="bg-white"
        >
          {categories.map((category, index) => {
            const isActive = activeCategory.slug === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                id={`${idPrefix}-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`${idPrefix}-panel`}
                onClick={() => setActiveSlug(category.slug)}
                className={`flex w-full items-center justify-between border-b border-black/20 px-5 py-4 text-left font-lato text-sm font-bold transition-colors last:border-b-0 focus-visible:outline-offset-[-3px] ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-white text-black hover:bg-secondary hover:text-white"
                }`}
              >
                <span>{category.name}</span>
                <span
                  aria-hidden="true"
                  className={isActive ? "text-white" : "text-primary"}
                >
                  {String(category.resources.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div
        id={`${idPrefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${activeIndex}`}
        className="min-w-0"
      >
        <div className="mb-8 border-b-2 border-black/20 pb-6">
          <p className="font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {copy.text_Resource_library}
          </p>
          <h2 className="mt-2 font-afacad text-4xl font-bold text-secondary sm:text-5xl">
            {activeCategory.name}
          </h2>
        </div>

        {activeCategory.resources.length > 0 &&
        activeCategory.slug.toLowerCase() === "publications" ? (
          <PublicationLinks
            resources={activeCategory.resources}
            idPrefix={idPrefix}
            undatedLabel={copy.text_Year_not_listed || "Research Reports"}
          />
        ) : activeCategory.resources.length > 0 ? (
          <div className="grid min-w-0 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {activeCategory.resources.map((resource) => (
              <ResourceCard
                key={`${activeCategory.slug}-${resource.href}`}
                category={activeCategory.name}
                categorySlug={activeCategory.slug}
                resource={resource}
              />
            ))}
          </div>
        ) : (
          <div className="border-l-4 border-primary bg-[#f4f4f4] p-6">
            <p className="font-afacad text-xl font-bold text-black">
              {copy.text_No_resources_added_yet}
            </p>
            <p className="mt-2 font-lato text-sm leading-6 text-black/60">
              {copy.text_Files_placed_in_the}
              {activeCategory.name}
              {copy.text_folder_will_appear_here_after_the_next_b}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
