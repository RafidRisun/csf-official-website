"use client";

import CountUpStat from "@/components/home/CountUpStat";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import { servicesData } from "@/constants/data";
import {
  Glasses,
  Eye,
  ClipboardList,
  Sparkles,
  Stethoscope,
  Accessibility,
  Ear,
  Scan,
  UserCheck,
  Activity,
  GraduationCap,
  UserCog,
  MessageSquare,
  Award,
  Users,
  HeartPulse,
  Building2,
  PhoneCall,
  Apple,
  Briefcase,
  Network,
} from "lucide-react";

export const impactStats = [
  { count: 25570, description: "Received Free Spectacles", icon: Glasses },
  {
    count: 1274,
    description: "PWD Received Ophthalmological Assessment",
    icon: Eye,
  },
  {
    count: 4870,
    description: "Children Registered with BCPR",
    icon: ClipboardList,
  },
  {
    count: 9250,
    description: "Children Received Free Cataract Surgery",
    icon: Sparkles,
  },
  {
    count: 1255,
    description: "Early Detection & Early Intervention",
    icon: Stethoscope,
  },
  {
    count: 2141,
    description: "Wheelchair & Assistive Devices Distributed",
    icon: Accessibility,
  },
  { count: 358, description: "Hearing Aid Provided", icon: Ear },
  { count: 2078, description: "White Canes Provided", icon: Scan },
  {
    count: 1250,
    description: "Children Received Medical Consultation",
    icon: UserCheck,
  },
  {
    count: 420,
    description: "Epilepsy Children Received Treatment",
    icon: Activity,
  },
  {
    count: 499,
    description: "Pre-School Education from ShishuShorgo",
    icon: GraduationCap,
  },
  {
    count: 136,
    description: "Trained Community Rehabilitation Therapist",
    icon: UserCog,
  },
  {
    count: 238,
    description: "Children Received Speech Therapy",
    icon: MessageSquare,
  },
  {
    count: 200,
    description: "PWD Received Scholarship for Education",
    icon: Award,
  },
  { count: 31560, description: "Trained Key Informants", icon: Users },
  {
    count: 3882,
    description: "Children Received Rehab Services",
    icon: HeartPulse,
  },
  { count: 150, description: "Ramps Constructed", icon: Building2 },
  {
    count: 600,
    description: "Children Received Telerehab Services",
    icon: PhoneCall,
  },
  {
    count: 430,
    description: "Caregivers Received Nutritional Guidance",
    icon: Apple,
  },
  {
    count: 220,
    description: "PWD Received Vocational Training",
    icon: Briefcase,
  },
  {
    count: 457,
    description: "Trained Community Referral Network",
    icon: Network,
  },
];

export default function OurServices() {
  // Duplicate array for seamless endless scrolling loop
  const marqueeItems = [...impactStats, ...impactStats];

  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      {/* Intro Header Section */}
      <SectionWrapper title="Our Services" backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold text-black sm:text-4xl md:text-5xl">
              Delivering Sustainable Care & Inclusive Support
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>
              Through a comprehensive, community-rooted model, CSF Global has
              delivered transformative medical interventions, inclusive
              educational opportunities, and adaptive resources to thousands of
              children and persons with disabilities across Bangladesh. From
              restoring sight via free cataract surgeries and specialized eye
              care to distributing vital mobility aids and medical
              consultations, the organization bridges critical healthcare gaps
              at the grassroots level.
            </p>
            <p className="text-sm text-gray-600 sm:text-base">
              Beyond direct clinical relief, CSF Global drives systemic change
              by empowering communities—training over 31,000 Key Informants,
              building accessible infrastructure, and equipping families with
              rehabilitation, nutritional guidance, and vocational training to
              build a fully inclusive society.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Infinite Scroll Marquee Banner */}
      <section
        aria-label="Our impact in numbers"
        className="w-full overflow-hidden bg-white py-6"
      >
        <div className="group flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
            {marqueeItems.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={`${stat.description}-${idx}`}
                  className="flex min-w-[260px] items-center gap-3.5 rounded-lg bg-white p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-afacad text-2xl font-bold leading-none text-black">
                      {stat.count.toLocaleString("en-US")}+
                    </span>
                    <span className="mt-1 font-lato text-xs font-medium leading-tight text-gray-600">
                      {stat.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <SectionWrapper title="" backgroundColor="white">
        <div className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {servicesData.map((service) => (
            <ServicesCard
              key={service.id}
              id={service.id}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
