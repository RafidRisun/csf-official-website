"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import BlockRenderer, { type BodyBlock } from "@/components/BlockRenderer";
import SectionWrapper from "@/components/SectionWrapper";

import { useParams, useRouter } from "next/navigation";

export default function NetworkDetails() {
  const site = useSiteContent();
  const copy = site.app_who_we_are_our_network_detail_page;
  const networkDetailsData = site.networks.items;

  const params = useParams();
  const router = useRouter();

  // Safely extract and locate network by ID
  const currentNetworkId = params?.id;
  const currentNetwork = networkDetailsData.find(
    (network) => String(network.id) === currentNetworkId,
  );

  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      {/* Top Action Bar / Back Button */}
      <div className="flex w-full max-w-7xl items-center justify-start px-4 pt-4 sm:px-6 lg:px-4">
        <button
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-primary text-white font-lato font-bold hover:bg-secondary transition-colors duration-300 rounded-sm cursor-pointer text-sm sm:text-base"
        >
          {copy.text___Return}
        </button>
      </div>

      {/* Network Main Content */}
      <SectionWrapper
        title={currentNetwork?.title || copy.text_Network_Details}
        backgroundColor="white"
      >
        <div className="w-full">
          {currentNetwork?.body ? (
            <BlockRenderer blocks={currentNetwork.body as BodyBlock[]} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center w-full">
              <p className="text-gray-500 font-lato text-lg">
                {copy.text_No_network_details_available_}
              </p>
              <p className="text-gray-400 font-lato text-sm mt-1">
                {copy.text_The_requested_network_program_details_co}
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
