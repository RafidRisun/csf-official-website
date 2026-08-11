"use client";

import BlockRenderer from "@/components/BlockRenderer";
import SectionWrapper from "@/components/SectionWrapper";
import { researchDetailsData } from "@/constants/research";
import { useParams, useRouter } from "next/navigation";

export default function ResearchDetails() {
  const params = useParams();
  const router = useRouter();

  // Safely extract and locate research item by ID
  const currentResearchId = params?.id;
  const currentResearch = researchDetailsData.find(
    (research) => research.id === currentResearchId,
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

      {/* Research Main Content */}
      <SectionWrapper
        title={currentResearch?.title || "Research Details"}
        backgroundColor="white"
      >
        <div className="w-full">
          {currentResearch?.body ? (
            <BlockRenderer blocks={currentResearch.body as any} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center w-full">
              <p className="text-gray-500 font-lato text-lg">
                No research details available.
              </p>
              <p className="text-gray-400 font-lato text-sm mt-1">
                The requested research project or publication could not be
                found.
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
