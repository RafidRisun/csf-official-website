"use client";

import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import SectionWrapper from "@/components/SectionWrapper";
import { assistiveDevicesData } from "@/constants/data";

export default function AssistiveDevices() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper title="Our Assistive Devices" backgroundColor="white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full items-stretch">
          {assistiveDevicesData.map((device) => (
            <AssistiveDeviceCard
              key={device.id}
              id={device.id}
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
