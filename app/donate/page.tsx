"use client";
import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import DonateListItem from "@/components/DonateListItem";
import NewsCard from "@/components/NewsCard";
import OpeningCard from "@/components/OpeningCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  networksData,
  newsData,
  openingData,
  partners,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Resources() {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      setWindowWidth(window.innerWidth);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full bg-white">
      <PageHeader
        imageUrl="/images/Girl peeking from window.jpg"
        title="Donate"
      />
      <SectionWrapper
        title="Donate for children in need"
        backgroundColor="white"
      >
        <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
          CSF is an NGO that depends on generous support from
        </p>
        <ul className="list-disc list-inside text-lg font-lato font-normal text-justify leading-10 text-black">
          <li>Individuals</li>
          <li>Foundations</li>
          <li>Corporations</li>
          <li>Public Resources</li>
        </ul>
        <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
          to fund our programs and initiatives. Your donation can make a real
          difference in the lives of children with disabilities in Bangladesh.
          Every contribution helps us provide essential services, assistive
          devices, and support to those who need it most.
        </p>
        <div className="flex w-full items-center justify-between">
          {donateItems.map((item, index) => (
            <div className="flex gap-2" key={index}>
              <Image src={item.url} alt={item.title} width={60} height={60} />
              <div className="flex flex-col">
                <h3 className="text-sm font-lato font-normal text-black">
                  {item.title}
                </h3>
                <h2 className="text-3xl font-lato font-extrabold text-black">
                  {item.amount}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
          If you would like to support us in general or support any particular
          project, please donate to:
        </p>
      </SectionWrapper>
      <div className="flex flex-col items-start justify-start gap-8 pb-16 max-w-7xl w-full text-black">
        <h1 className="font-afacad font-extrabold text-4xl text-primary">
          Bank Account Details
        </h1>
        <div className="flex items-start gap-4 w-full bg-gray-100 border border-gray-300 rounded-lg p-4">
          <div className="flex flex-col gap-2">
            <span className="font-lato font-bold">Account Name</span>
            <span className="font-lato font-bold">Account Number</span>
            <span className="font-lato font-bold">SWIFT-code</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-lato font-bold">:</span>
            <span className="font-lato font-bold">:</span>
            <span className="font-lato font-bold">:</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-lato">Child Sight Foundation</span>
            <span className="font-lato">
              34021071 (Sonali Bank Ltd, Pan Pacific Sonargaon Hotel branch,
              Dhaka) Dhaka, Bangladesh
            </span>
            <span className="font-lato">BSONBDDH</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const donateItems = [
  {
    title: "Donate Eyeglasses",
    url: "/svg/icons/red/Eyeglasses.svg",
    amount: "$75",
  },
  {
    title: "Special Wheel-chair",
    url: "/svg/icons/red/Wheelchair.svg",
    amount: "$165",
  },
  {
    title: "Hearing Aid",
    url: "/svg/icons/red/Ear.svg",
    amount: "$100",
  },
  {
    title: "Braille Book",
    url: "/svg/icons/red/Book.svg",
    amount: "$35",
  },
  {
    title: "White Cane",
    url: "/svg/icons/red/PersonSimpleWalk.svg",
    amount: "$5",
  },
];
