"use client";

import BlockRenderer from "@/components/BlockRenderer";
import SectionWrapper from "@/components/SectionWrapper";
import { networkDetailsData } from "@/constants/network";
import { useParams, useRouter } from "next/navigation";

export default function NetworkDetails() {
  const params = useParams();
  const router = useRouter();

  // Safely extract and locate network by ID
  const currentNetworkId = params?.id;
  const currentNetwork = networkDetailsData.find(
    (network) => network.id === currentNetworkId,
  );

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      {/* Top Action Bar / Back Button */}
      <div className="flex w-full items-center justify-start pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <button
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 rounded-sm cursor-pointer text-sm sm:text-base"
        >
          ← Return
        </button>
      </div>

      {/* Network Main Content */}
      <SectionWrapper
        title={currentNetwork?.title || "Network Details"}
        backgroundColor="white"
      >
        <div className="w-full">
          {currentNetwork?.body ? (
            <BlockRenderer blocks={currentNetwork.body as any} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center w-full">
              <p className="text-gray-500 font-lato text-lg">
                No network details available.
              </p>
              <p className="text-gray-400 font-lato text-sm mt-1">
                The requested network program details could not be found.
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
