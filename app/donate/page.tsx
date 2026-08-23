"use client";

import PageHeader from "@/components/PageHeader";
import SectionWrapper from "@/components/SectionWrapper";
import Image from "next/image";

export default function Resources() {
  return (
    <div className="flex flex-col items-center w-full bg-white overflow-hidden min-h-screen">
      <PageHeader
        imageUrl="/images/Girl peeking from window.jpg"
        title="Donate"
      />

      {/* Main Donation Overview */}
      <SectionWrapper
        title="Donate for children in need"
        backgroundColor="white"
      >
        <div className="flex flex-col gap-6 text-black">
          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            CSF Global is an NGO that depends on generous support from:
          </p>

          <ul className="list-disc list-inside text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8 pl-2 sm:pl-4 space-y-1">
            <li>Individuals</li>
            <li>Foundations</li>
            <li>Corporations</li>
            <li>Public Resources</li>
          </ul>

          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            to fund our programs and initiatives. Your donation can make a real
            difference in the lives of children with disabilities in Bangladesh.
            Every contribution helps us provide essential services, assistive
            devices, and support to those who need it most.
          </p>

          {/* Impact Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full my-6">
            {donateItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border border-transparent p-4 transition-colors duration-300 hover:border-primary hover:bg-white"
              >
                <div className="relative w-12 h-12 shrink-0">
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xs sm:text-sm font-lato font-semibold text-gray-700">
                    {item.title}
                  </h3>
                  <h2 className="text-2xl sm:text-3xl font-lato font-extrabold text-primary">
                    {item.amount}
                  </h2>
                </div>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg font-lato text-left sm:text-justify leading-relaxed sm:leading-8">
            If you would like to support us in general or support any particular
            project, please donate to:
          </p>
        </div>
      </SectionWrapper>

      {/* Bank Account Details */}
      <div className="flex flex-col items-start justify-start gap-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl w-full text-black">
        <h1 className="font-afacad font-extrabold text-3xl sm:text-4xl text-primary">
          Bank Account Details
        </h1>

        <div className="w-full border border-gray-200 bg-gray-50 p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                Account Name
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                Child Sight Foundation
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                Account Number & Bank Branch
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                34021071
              </span>
              <span className="font-lato text-gray-600 text-sm">
                Sonali Bank Ltd, Pan Pacific Sonargaon Hotel branch, Dhaka,
                Bangladesh
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-lato font-bold text-gray-500 text-xs uppercase tracking-wider">
                SWIFT Code
              </span>
              <span className="font-lato font-semibold text-gray-900 text-base sm:text-lg">
                BSONBDDH
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const donateItems = [
  {
    id: "eyeglasses",
    title: "Donate Eyeglasses",
    url: "/svg/icons/red/Eyeglasses.svg",
    amount: "$75",
  },
  {
    id: "wheelchair",
    title: "Special Wheel-chair",
    url: "/svg/icons/red/Wheelchair.svg",
    amount: "$165",
  },
  {
    id: "hearing-aid",
    title: "Hearing Aid",
    url: "/svg/icons/red/Ear.svg",
    amount: "$100",
  },
  {
    id: "braille-book",
    title: "Braille Book",
    url: "/svg/icons/red/Book.svg",
    amount: "$35",
  },
  {
    id: "white-cane",
    title: "White Cane",
    url: "/svg/icons/red/PersonSimpleWalk.svg",
    amount: "$5",
  },
];
