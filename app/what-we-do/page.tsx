import AssistiveDeviceCard from "@/components/AssistiveDeviceCard";
import NewsCard from "@/components/NewsCard";
import PageHeader from "@/components/PageHeader";
import ResearchCard from "@/components/ResearchCard";
import SectionWrapper from "@/components/SectionWrapper";
import ServicesCard from "@/components/ServicesCard";
import {
  assistiveDevicesData,
  newsData,
  researchData,
  servicesData,
} from "@/constants/data";
import Image from "next/image";
import Link from "next/link";

const operatingPrinciples = [
  [
    "01",
    "Find the need",
    "Community-led screening reveals children who formal systems often miss.",
  ],
  [
    "02",
    "Respond directly",
    "Mobile teams connect diagnosis with treatment, therapy, and assistive devices.",
  ],
  [
    "03",
    "Build lasting access",
    "Families, schools, and local leaders carry inclusion into everyday life.",
  ],
];

const approachPillars = [
  {
    number: "01",
    title: "Research",
    image: "/images/what-we-do/research.jpg",
    alt: "Research work in a community",
    description:
      "Population-based data shows where systems fail children. We use that evidence to develop practical methods, international guidance, and national surveillance tools.",
    outcome: "Evidence identifies the gap",
  },
  {
    number: "02",
    title: "Service",
    image: "/images/what-we-do/therapy.jpg",
    alt: "A child taking part in therapy",
    description:
      "Mobile diagnostics, specialist treatment, surgery, therapy, nutrition support, and assistive devices bring immediate care closer to hard-to-reach families.",
    outcome: "Care responds to the need",
  },
  {
    number: "03",
    title: "Community Inclusion",
    image: "/images/what-we-do/social-inclusion.JPG",
    alt: "Children participating in a social inclusion activity",
    description:
      "Inclusive education, parent groups, home-based therapy, and trained local volunteers help children participate in school, family, and community life.",
    outcome: "Participation makes change last",
  },
];

export default function HowWeWork() {
  return (
    <></>
    // <div className="flex w-full flex-col items-center overflow-hidden bg-white">
    //   <PageHeader
    //     imageUrl="/images/group-therapy.jpg"
    //     imagePosition="center 52%"
    //     title="What We Do"
    //   />

    //   <section className="w-full border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
    //     <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-4">
    //       <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
    //         <div>
    //           <p className="mb-4 font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
    //             From evidence to action
    //           </p>
    //           <h2 className="font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.035em] text-secondary sm:text-5xl lg:text-6xl">
    //             One connected
    //             <span className="block text-primary">system of support.</span>
    //           </h2>
    //         </div>
    //         <div className="border-l-4 border-primary pl-6">
    //           <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
    //             CSF Global uses an integrated, community-based approach to
    //             disability and child health. The Key Informant Method helps
    //             local volunteers find children who may otherwise remain unseen;
    //             mobile medical teams then connect diagnosis to treatment,
    //             rehabilitation, assistive technology, and continued support.
    //           </p>
    //           <p className="mt-5 font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
    //             Clinical care is only one part of the work. We also strengthen
    //             family groups, inclusive education, nutrition services, national
    //             registration systems, and advocacy that removes the barriers
    //             surrounding a child.
    //           </p>
    //         </div>
    //       </div>

    //       <div className="grid w-full border border-black bg-black md:grid-cols-3">
    //         {operatingPrinciples.map(([number, title, description], index) => (
    //           <div
    //             key={number}
    //             className={`min-h-56 border border-white/15 p-6 sm:p-8 ${
    //               index === 1
    //                 ? "bg-primary text-white"
    //                 : "bg-secondary text-white"
    //             }`}
    //           >
    //             <span
    //               className={`font-afacad text-sm font-bold tracking-[0.18em] ${
    //                 index === 1 ? "text-secondary" : "text-primary"
    //               }`}
    //             >
    //               {number}
    //             </span>
    //             <h3 className="mt-8 font-afacad text-2xl font-bold sm:text-3xl">
    //               {title}
    //             </h3>
    //             <p className="mt-3 font-lato text-sm leading-6 text-white/70 sm:text-base">
    //               {description}
    //             </p>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   <SectionWrapper title="Our Services" backgroundColor="grey">
    //     <div className="grid w-full gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
    //       <p className="max-w-3xl font-lato text-base leading-8 text-black/70 sm:text-lg">
    //         Our services form a continuum—from early detection and specialist
    //         treatment to rehabilitation, family support, inclusive education,
    //         and rights-based advocacy.
    //       </p>
    //       <p className="border-l-4 border-primary pl-5 font-afacad text-2xl font-bold leading-tight text-secondary lg:justify-self-end">
    //         Care works best when no step stands alone.
    //       </p>
    //     </div>

    //     <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
    //       {servicesData.map((service) => (
    //         <div
    //           key={service.id}
    //           className="w-[82vw] min-w-[280px] shrink-0 snap-start md:w-full md:min-w-0"
    //         >
    //           <ServicesCard {...service} />
    //         </div>
    //       ))}
    //     </div>

    //     <Link
    //       href="/what-we-do/our-services"
    //       className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit sm:self-end"
    //     >
    //       Explore all services →
    //     </Link>
    //   </SectionWrapper>

    //   <SectionWrapper title="News & Stories" backgroundColor="white">
    //     <div className="grid w-full gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
    //       <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
    //         The work is measured in lives, not only outputs.
    //       </p>
    //       <p className="font-lato text-base leading-8 text-black/65 sm:text-lg">
    //         Follow the programs, people, and community partnerships behind the
    //         numbers—from awareness events and volunteer action to clinical and
    //         rehabilitation milestones.
    //       </p>
    //     </div>

    //     <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
    //       {newsData.slice(0, 4).map((news) => (
    //         <div
    //           key={news.id}
    //           className="w-[82vw] min-w-[280px] shrink-0 snap-start md:w-full md:min-w-0"
    //         >
    //           <NewsCard {...news} />
    //         </div>
    //       ))}
    //     </div>

    //     <Link
    //       href="/what-we-do/news-stories"
    //       className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:w-fit sm:self-end"
    //     >
    //       See all news & stories →
    //     </Link>
    //   </SectionWrapper>

    //   <section className="relative isolate flex min-h-[36rem] w-full items-center overflow-hidden border-y-8 border-primary bg-black px-4 py-20 sm:px-6 lg:px-4">
    //     <Image
    //       src="/images/momandson.jpg"
    //       alt="A mother and child supported by CSF Global"
    //       fill
    //       sizes="100vw"
    //       className="-z-20 object-cover object-center"
    //     />
    //     <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.96),rgba(0,0,0,0.72)_55%,rgba(0,0,0,0.18))]" />

    //     <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 text-white">
    //       <div className="max-w-4xl">
    //         <p className="font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
    //           Our approach
    //         </p>
    //         <h2 className="mt-4 font-afacad text-4xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
    //           A continuous cycle of
    //           <span className="block text-primary">learning and action.</span>
    //         </h2>
    //         <p className="mt-6 max-w-3xl border-l-4 border-primary pl-5 font-lato text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
    //           Research identifies the gap. Services respond. Community inclusion
    //           makes the result durable. New field evidence then improves the
    //           next round of work, allowing the cycle to grow stronger and reach
    //           further.
    //         </p>
    //       </div>

    //       <div className="grid w-full border border-white/25 bg-black/65 backdrop-blur-sm md:grid-cols-3">
    //         {[
    //           ["Research", "Understand"],
    //           ["Service", "Respond"],
    //           ["Inclusion", "Sustain"],
    //         ].map(([label, action], index) => (
    //           <div
    //             key={label}
    //             className="flex items-center justify-between border border-white/15 p-5 sm:p-6"
    //           >
    //             <div>
    //               <p className="font-afacad text-xs font-bold uppercase tracking-[0.18em] text-primary">
    //                 0{index + 1} / {action}
    //               </p>
    //               <p className="mt-2 font-afacad text-2xl font-bold">{label}</p>
    //             </div>
    //             <span
    //               className="font-afacad text-3xl text-white/25"
    //               aria-hidden="true"
    //             >
    //               {index < 2 ? "→" : "↻"}
    //             </span>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
    //     <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-4">
    //       <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
    //         <div>
    //           <p className="font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary sm:text-sm">
    //             The three pillars
    //           </p>
    //           <h2 className="mt-3 font-afacad text-4xl font-bold tracking-[-0.035em] text-secondary sm:text-5xl">
    //             Different disciplines. One outcome.
    //           </h2>
    //         </div>
    //         <p className="border-l-4 border-primary pl-5 font-lato text-base leading-8 text-black/65 sm:text-lg">
    //           Every pillar strengthens the others, keeping the model practical,
    //           accountable, and rooted in real lives.
    //         </p>
    //       </div>

    //       <div className="grid w-full border border-black bg-black lg:grid-cols-3">
    //         {approachPillars.map((pillar) => (
    //           <article
    //             key={pillar.number}
    //             className="flex h-full flex-col border border-black bg-white"
    //           >
    //             <div className="relative min-h-64 overflow-hidden">
    //               <Image
    //                 src={pillar.image}
    //                 alt={pillar.alt}
    //                 fill
    //                 sizes="(max-width: 1024px) 100vw, 33vw"
    //                 className="object-cover"
    //               />
    //               <span className="absolute left-0 top-0 bg-primary px-4 py-3 font-afacad text-sm font-bold text-white">
    //                 {pillar.number}
    //               </span>
    //             </div>
    //             <div className="flex flex-1 flex-col p-6 sm:p-8">
    //               <h3 className="font-afacad text-3xl font-bold leading-tight text-secondary">
    //                 {pillar.title}
    //               </h3>
    //               <p className="mt-4 flex-1 font-lato text-sm leading-7 text-black/65 sm:text-base">
    //                 {pillar.description}
    //               </p>
    //               <p className="mt-7 border-t border-black/15 pt-4 font-afacad text-xs font-bold uppercase tracking-[0.14em] text-primary">
    //                 {pillar.outcome}
    //               </p>
    //             </div>
    //           </article>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   <SectionWrapper title="Our Research" backgroundColor="grey">
    //     <div className="grid w-full gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
    //       <div>
    //         <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
    //           Field evidence shapes every practical decision.
    //         </p>
    //         <div className="mt-6 grid grid-cols-2 border border-black bg-black">
    //           {[
    //             ["64", "District roots"],
    //             ["KIM", "Early detection"],
    //             ["CP", "National register"],
    //             ["Open", "Shared learning"],
    //           ].map(([value, label]) => (
    //             <div
    //               key={label}
    //               className="min-h-28 border border-white/15 bg-secondary p-4 text-white"
    //             >
    //               <p className="font-afacad text-2xl font-bold text-primary">
    //                 {value}
    //               </p>
    //               <p className="mt-2 font-lato text-xs uppercase tracking-[0.1em] text-white/60">
    //                 {label}
    //               </p>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //       <p className="font-lato text-base leading-8 text-black/70 sm:text-lg sm:leading-9">
    //         Population-based studies and clinical insights reveal the visual,
    //         mobility, and participation barriers children face in low-resource
    //         environments. That evidence guides assistive-device selection,
    //         improves early-detection methods, supports national surveillance,
    //         and helps program planners invest where the need is greatest.
    //         Research is not a separate output at CSF Global—it is the feedback
    //         system that keeps services relevant.
    //       </p>
    //     </div>

    //     <div className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
    //       {researchData.slice(0, 4).map((research) => (
    //         <div
    //           key={research.id}
    //           className="w-[82vw] min-w-[280px] shrink-0 snap-start md:w-full md:min-w-0"
    //         >
    //           <ResearchCard {...research} />
    //         </div>
    //       ))}
    //     </div>

    //     <Link
    //       href="/what-we-do/our-research"
    //       className="w-full bg-primary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-secondary sm:w-fit sm:self-end"
    //     >
    //       View all research →
    //     </Link>
    //   </SectionWrapper>

    //   <SectionWrapper title="Our Assistive Devices" backgroundColor="white">
    //     <div className="grid w-full gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
    //       <p className="font-afacad text-3xl font-bold leading-tight text-secondary sm:text-4xl">
    //         The right device can open an everyday world.
    //       </p>
    //       <p className="font-lato text-base leading-8 text-black/65 sm:text-lg">
    //         Devices are selected around the child, their environment, and their
    //         participation goals—then paired with fitting, training, and family
    //         guidance so support continues at home and school.
    //       </p>
    //     </div>

    //     <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3">
    //       {assistiveDevicesData.map((device) => (
    //         <AssistiveDeviceCard key={device.id} {...device} />
    //       ))}
    //     </div>

    //     <Link
    //       href="/what-we-do/assistive-devices"
    //       className="w-full bg-secondary px-7 py-4 text-center font-afacad text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary sm:w-fit sm:self-end"
    //     >
    //       Explore assistive devices →
    //     </Link>
    //   </SectionWrapper>
    // </div>
  );
}
