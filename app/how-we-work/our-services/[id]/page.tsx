"use client";
import SectionWrapper from "@/components/SectionWrapper";
import BlockRenderer from "@/components/BlockRenderer";
import React from "react";
import { servicesDetailsData } from "@/constants/services";
import { useParams, useRouter } from "next/navigation";

export default function ServiceDetails() {
  // Select the active service (e.g., the first service or pass props for selected service)
  const currentServiceId = useParams().id; // Assuming the service ID is passed as a route parameter
  const currentService = servicesDetailsData.find(
    (service) => service.id === currentServiceId,
  );

  const router = useRouter();

  return (
    <div className="flex flex-col items-center w-full bg-white">
      <div className="flex w-full items-center justify-start pt-4 max-w-7xl">
        <button
          onClick={() => router.replace("/our-services")}
          className="px-4 py-2 bg-primary text-white font-lato font-bold cursor-pointer hover:bg-secondary transition-colors duration-300"
        >
          Back to Services
        </button>
      </div>
      <SectionWrapper
        title={currentService?.title || "Service Details"}
        backgroundColor="white"
      >
        {currentService?.body ? (
          <BlockRenderer blocks={currentService.body as any} />
        ) : (
          <p className="text-gray-500">No service details available.</p>
        )}
      </SectionWrapper>
    </div>
  );
}
