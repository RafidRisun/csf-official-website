import SectionWrapper from "@/components/SectionWrapper";
import React from "react";

export default function Internship() {
  return (
    <SectionWrapper title="Internship" backgroundColor="white">
      <h3 className="font-lato font-bold text-2xl text-black">
        Shape The Future of Grassroots Healthcare
      </h3>
      <p className="text-lg font-lato font-normal text-justify leading-10 text-black">
        We are always looking for passionate, driven interns to support our
        technical, research, and field coordination teams. Gain valuable,
        practical experience while playing a direct role in creating a
        rights-based, inclusive society.
      </p>
      <div className="flex flex-col gap-4 w-full">
        <h4 className="font-bold text-2xl">
          Submit your CV and area of interest to:{" "}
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
      </div>
    </SectionWrapper>
  );
}
