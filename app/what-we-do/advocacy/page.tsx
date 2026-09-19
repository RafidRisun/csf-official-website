import SectionWrapper from "@/components/SectionWrapper";
import WorkAreaCard from "@/components/WorkAreaCard";
import {
  advocacyMediaLinks,
  advocacyPrograms,
  advocacyThemes,
} from "@/constants/empowerment-advocacy";
import Link from "next/link";

export default function AdvocacyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      <SectionWrapper title="Advocacy" backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl">
              Advancing Rights, Dignity & Participation
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-8 text-black/70 sm:text-lg">
            <p>
              Advocacy is essential to creating a rights-based and inclusive
              society. Beyond delivering services, CSF Global works to increase
              awareness, challenge barriers and promote the equal participation
              of children and persons with disabilities.
            </p>
            <p className="text-sm text-black/60 sm:text-base">
              This work brings accessible information to families, young
              people, community leaders, service providers and the wider public
              through campaigns, visual materials and community media.
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-2">
          {advocacyPrograms.map((program) => (
            <WorkAreaCard
              key={program.id}
              href={`/what-we-do/advocacy/${program.id}`}
              icon={program.icon}
              title={program.title}
              description={program.description}
            />
          ))}
        </div>
      </SectionWrapper>

      <section className="w-full bg-secondary py-14 text-white sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-4">
          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.18em] text-primary">
              What we speak up for
            </p>
            <h2 className="mt-3 font-afacad text-3xl font-bold leading-tight sm:text-4xl">
              Practical messages that help communities act.
            </h2>
          </div>
          <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">
            {advocacyThemes.map((theme, index) => (
              <div
                key={theme}
                className="flex min-h-20 items-center gap-4 border-b border-r border-white/15 px-5 py-4"
              >
                <span className="font-lato text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-lato text-sm font-semibold text-white/85">
                  {theme}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionWrapper title="CSF Global Media" backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <p className="max-w-2xl font-lato text-base leading-8 text-black/65 sm:text-lg">
            Follow CSF Global&apos;s video channels for awareness programmes,
            community activities and public information on disability and
            inclusion.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {advocacyMediaLinks.map((channel) => (
              <Link
                key={channel.href}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-20 items-center justify-between border border-black bg-white px-5 py-4 font-lato text-sm font-bold text-black transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {channel.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
