"use client";
import SectionWrapper from "@/components/SectionWrapper";
import { openingData } from "@/constants/data";
import { useParams } from "next/navigation";
import React from "react";

export default function OpeningDetails() {
  const openingId = useParams().id;
  const opening = openingData.find(
    (opening) => opening.id === Number(openingId),
  );
  return (
    <SectionWrapper title={opening?.title} backgroundColor="white">
      <div className="flex flex-col items-center w-full bg-white">
        <div className="w-full max-w-4xl p-4 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">{opening?.title}</h2>
          <p className="mb-2">
            <strong>Location:</strong> {opening?.location}
          </p>
          <p className="mb-2">
            <strong>Type:</strong> {opening?.type}
          </p>
          <p className="mb-2">
            <strong>Department:</strong> {opening?.department}
          </p>
          <p className="mb-2">
            <strong>Commitment:</strong> {opening?.commitment}
          </p>
          <p className="mb-2">
            <strong>Duration:</strong> {opening?.duration}
          </p>
          <p className="mb-4">
            <strong>Overview:</strong> {opening?.overview}
          </p>
          <div className="mb-4">
            <strong>Responsibilities:</strong>
            <ul className="list-disc list-inside">
              {opening?.responsibilities.map((resp, index) => (
                <li key={index}>{resp}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 w-full">
            <h4 className="font-bold text-2xl">
              To apply, Submit your CV and cover letter:{" "}
            </h4>
            <p className="text-lg font-lato font-light text-justify leading-10 text-black">
              <span className="font-bold">Email:</span>{" "}
              <a
                href="mailto:internships@csf.org"
                className="text-primary hover:underline"
              >
                internships@csf.org
              </a>
            </p>
            <p className="text-lg font-lato font-light text-justify leading-10 text-black">
              <span className="font-bold">Subject:</span> {opening?.title}{" "}
              Application
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
