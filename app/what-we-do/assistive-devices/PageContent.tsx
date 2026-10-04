"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import SectionWrapper from "@/components/SectionWrapper";

export default function AssistiveDevices() {
  const site = useSiteContent();
  const copy = site.app_what_we_do_assistive_devices_page;
  const assistiveDevicesData = site.assistiveDevicesData.items;

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <SectionWrapper
        title={copy.title_Our_Assistive_Devices}
        backgroundColor="white"
      >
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
