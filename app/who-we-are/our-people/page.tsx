"use client";

import PeopleCard from "@/components/people/PeopleCard";
import { peopleData } from "@/constants/data";
import { useState } from "react";

type TabType = "Executive Board" | "Staff" | "Volunteer";

export default function OurPeople() {
  const [tab, setTab] = useState<TabType>("Executive Board");

  const tabs: TabType[] = ["Executive Board", "Staff", "Volunteer"];

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden">
      <div className="flex w-full relative items-center justify-center bg-white px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-start gap-8 py-10 lg:py-16 max-w-7xl w-full text-black">
          {/* Header & Filter Tabs */}
          <div className="flex flex-col sm:flex-row w-full items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-4 sm:pb-0 sm:border-b-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-afacad font-bold text-primary">
              Our People
            </h1>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {tabs.map((t) => (
                <button
                  key={t}
                  className={`px-3 sm:px-4 py-2 font-lato text-sm sm:text-base lg:text-lg cursor-pointer transition-colors duration-300 ${
                    tab === t
                      ? "bg-primary text-white font-bold"
                      : "text-black font-normal border-b-2 border-primary hover:bg-gray-100"
                  }`}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full">
            {peopleData
              .filter((person) => person.place === tab)
              .map((person) => (
                <PeopleCard
                  key={person.id}
                  id={person.id}
                  image={person.image}
                  name={person.name}
                  position={person.position}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
