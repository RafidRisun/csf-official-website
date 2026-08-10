"use client";
import NewsCard from "@/components/NewsCard";
import PeopleCard from "@/components/people/PeopleCard";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData, peopleData } from "@/constants/data";
import { useState } from "react";

export default function OurPeople() {
  const [tab, setTab] = useState<"Executive Board" | "Staff" | "Volunteer">(
    "Executive Board",
  );
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <div className="flex w-full relative items-center justify-center bg-white">
        <div className="flex flex-col items-start justify-start gap-8 py-16 max-w-7xl w-full text-black">
          <div className="flex w-full items-center justify-between">
            <h1 className="text-5xl font-afacad font-bold text-primary">
              Our People
            </h1>
            <div className="flex gap-2">
              {["Executive Board", "Staff", "Volunteer"].map((t) => (
                <button
                  key={t}
                  className={`px-4 py-2 font-lato font-bold text-lg cursor-pointer ${tab === t ? "bg-primary text-white" : "text-black font-normal border-b-2 border-primary hover:bg-gray-300 transition-colors duration-300"}`}
                  onClick={() =>
                    setTab(t as "Executive Board" | "Staff" | "Volunteer")
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 w-full">
            {peopleData
              .filter((person) => person.place === tab)
              .map((person, index) => (
                <PeopleCard
                  key={index}
                  url={person.url}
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
