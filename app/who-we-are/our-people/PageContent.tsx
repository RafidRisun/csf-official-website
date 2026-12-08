"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import PeopleCard from "@/components/people/PeopleCard";

import { useEffect, useState } from "react";

const peopleListStateKey = "our-people-list-state";

export default function OurPeople() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_our_people_page;
  const peopleData = site.peopleData.items;

  const [tab, setTab] = useState(copy.groups[0]?.value || "");
  const activeTab = copy.groups.some((group) => group.value === tab)
    ? tab
    : copy.groups[0]?.value;

  useEffect(() => {
    const savedState = sessionStorage.getItem(peopleListStateKey);
    if (!savedState) return;

    sessionStorage.removeItem(peopleListStateKey);

    const [savedScrollY, savedTab] = savedState.split(":");
    const scrollY = Number(savedScrollY);
    if (Number.isFinite(scrollY) && scrollY >= 0) {
      const tabExists = copy.groups.some((group) => group.value === savedTab);

      requestAnimationFrame(() => {
        if (tabExists) setTab(savedTab);
        requestAnimationFrame(() => window.scrollTo(0, scrollY));
      });
    }
  }, [copy.groups]);

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <div className="flex w-full relative items-center justify-center bg-white px-4 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-7xl flex-col items-start justify-start gap-6 py-8 text-black lg:py-12">
          {/* Header & Filter Tabs */}
          <div className="flex flex-col sm:flex-row w-full items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-4 sm:pb-0 sm:border-b-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-afacad font-bold text-primary">
              {copy.text_Our_People}
            </h1>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {copy.groups.map(({ value: t, label }) => (
                <button
                  key={t}
                  className={`px-3 sm:px-4 py-2 font-lato text-sm sm:text-base lg:text-lg cursor-pointer transition-colors duration-300 ${
                    activeTab === t
                      ? "bg-primary text-white font-bold"
                      : "text-black font-normal border-b-2 border-primary hover:bg-gray-100"
                  }`}
                  onClick={() => setTab(t)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full">
            {peopleData
              .filter((person) => person.place === activeTab)
              .map((person) => (
                <PeopleCard
                  key={person.id}
                  id={person.id}
                  image={person.image}
                  name={person.name}
                  position={person.position}
                  onClick={(event) => {
                    if (
                      event.button !== 0 ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    ) {
                      return;
                    }

                    sessionStorage.setItem(
                      peopleListStateKey,
                      `${window.scrollY}:${activeTab}`,
                    );
                  }}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
