"use client";
import InteractiveBangladeshMap from "@/components/InteractiveBangladeshMap";
import InteractiveMap from "@/components/InteractiveMap";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import { newsData } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function WhereWeWork() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Where We Work" backgroundColor="white">
        <div className="flex w-full gap-4">
          <div className="w-1/2">
            <InteractiveMap />
          </div>
          <div className="w-1/2 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-8">
              <p className="font-lato text-justify text-lg">
                CSF Global operates an internationally recognized,
                evidence-based network dedicated to eliminating preventable
                childhood disabilities and fostering rights-based inclusion.
                Bridging the gap between cutting-edge scientific research and
                grassroots community mobilization, the organization develops
                globally endorsed manuals, pioneers cost-effective early
                detection methods like the Key Informant Method (KIM), and
                delivers integrated health, rehabilitation, and livelihood
                services designed to empower marginalized children and their
                families.
              </p>
              <div className="flex flex-col gap-4">
                <span className="font-lato font-bold text-xl">
                  CSF Global is currently operating in:
                </span>
                <ul className="list-disc list-inside font-lato text-xl">
                  <li>Bangladesh</li>
                  <li>Nepal</li>
                  <li>Indonesia</li>
                  <li>Australia</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <SectionWrapper
        title="Ongoing Projects in Bangladesh"
        backgroundColor="white"
      >
        <div className="flex w-full gap-4">
          <div className="w-1/2">
            <InteractiveBangladeshMap />
          </div>
          <div className="w-1/2 flex gap-4">
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-2 bg-black text-white font-lato font-bold">
                Eye Care Program
              </div>
              <ul className="font-lato px-4 list-inside flex flex-col gap-2">
                <li>
                  <span className="font-bold">Shirajganj-</span> All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Bogra-</span> All sub-districts
                </li>
                <li>
                  <span className="font-bold">Pabna-</span> All sub-districts
                </li>
                <li>
                  <span className="font-bold">Rajshahi-</span> All Rajshahi City
                  Corporation and Bagmara
                </li>
                <li>
                  <span className="font-bold">Naogaon-</span>Naogaon Sadar and
                  Mohadebpur
                </li>
                <li>
                  <span className="font-bold">Tangail-</span>Bhuapur
                </li>
                <li>
                  <span className="font-bold">Patuakhali-</span>All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Barguna-</span>All sub-districts
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex p-2 bg-black text-white font-lato font-bold">
                Cerebral Palsy Program
              </div>
              <ul className="font-lato px-4 list-inside flex flex-col gap-2">
                <li>
                  <span className="font-bold">Shirajganj-</span> All
                  sub-districts
                </li>
                <li>
                  <span className="font-bold">Bogra-</span> All sub-districts
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
