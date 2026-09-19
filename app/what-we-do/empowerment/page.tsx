import SectionWrapper from "@/components/SectionWrapper";
import WorkAreaCard from "@/components/WorkAreaCard";
import {
  empowermentPrograms,
  empowermentStats,
} from "@/constants/empowerment-advocacy";

export default function EmpowermentPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-hidden bg-white">
      <SectionWrapper title="Empowerment" backgroundColor="white">
        <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="mt-1 font-afacad text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl">
              Building Ability, Choice & Independence
            </h2>
          </div>
          <div className="space-y-4 border-l border-black/15 pl-6 font-lato text-base leading-8 text-black/70 sm:text-lg">
            <p>
              Empowerment is not simply about providing services. It means
              enabling children and young people with disabilities, their
              families and communities to develop their abilities, make
              informed choices, become more independent and participate equally
              in society.
            </p>
            <p className="text-sm text-black/60 sm:text-base">
              CSF Global builds capacity at every level of service provision,
              connecting practical skills, youth leadership and caregiver
              knowledge with meaningful participation in everyday life.
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-3">
          {empowermentPrograms.map((program) => (
            <WorkAreaCard
              key={program.id}
              href={`/what-we-do/empowerment/${program.id}`}
              icon={program.icon}
              title={program.title}
              description={program.description}
            />
          ))}
        </div>
      </SectionWrapper>

      <section
        aria-label="Empowerment impact in numbers"
        className="w-full border-y border-black/10 bg-secondary text-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-4">
          {empowermentStats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-white/15 px-0 py-7 sm:px-6 lg:border-r lg:px-8 [&:nth-last-child(-n+3)]:lg:border-b-0 [&:nth-child(3n)]:lg:border-r-0"
            >
              <p className="font-lato text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-xs font-lato text-sm leading-6 text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
