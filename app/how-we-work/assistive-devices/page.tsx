"use client";
import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import { assistiveDevicesData, newsData, servicesData } from "@/constants/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function AssistiveDevices() {
  return (
    <div className="flex flex-col items-center w-full bg-white">
      <SectionWrapper title="Our Assistive Devices" backgroundColor="white">
        <div className="grid grid-cols-4 gap-2 w-full">
          {assistiveDevicesData.map((device, index) => (
            <AssistiveDeviceCard
              id={device.id}
              key={index}
              image={device.image}
              title={device.title}
              description={device.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
