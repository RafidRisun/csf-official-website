import { getSiteContent } from "@/sanity/lib/content";
import BlockRenderer, { type BodyBlock } from "@/components/BlockRenderer";
import AdvocacyResourceLibrary from "@/components/AdvocacyResourceLibrary";
import SectionWrapper from "@/components/SectionWrapper";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function AdvocacyDetailsPage({
  params,
}: PageProps<"/what-we-do/advocacy/[id]">) {
  const site = await getSiteContent();
  const copy = site.app_what_we_do_advocacy_detail_page;
  const advocacyPrograms = site.advocacyPrograms.items;

  const { id } = await params;
  const program = advocacyPrograms.find((item) => String(item.id) === id);

  if (!program) notFound();

  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      <div className="flex w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-4">
        <Link
          href={copy.href__what_we_do_advocacy}
          className="bg-primary px-5 py-3 font-lato text-sm font-bold text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {copy.text___Back_to_Advocacy}
        </Link>
      </div>
      <SectionWrapper title={program.title} backgroundColor="white">
        <figure className="relative h-[20rem] w-full overflow-hidden border-y border-black/10 sm:h-[28rem] lg:h-[34rem]">
          <Image
            src={program.image}
            alt={program.imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className={
              program.id === 2 ? "object-contain bg-[#f4f4f4]" : "object-cover"
            }
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
          {/* <figcaption className="absolute bottom-0 left-0 border-l-4 border-primary bg-black/75 px-5 py-3 font-lato text-xs font-bold uppercase tracking-[0.12em] text-white sm:text-sm">
            {program.title}
          </figcaption> */}
        </figure>
        <div className="w-full font-lato">
          <BlockRenderer blocks={program.body as BodyBlock[]} />
        </div>
        {program.id === 2 && <AdvocacyResourceLibrary />}
      </SectionWrapper>
    </div>
  );
}
