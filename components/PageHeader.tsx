import Image from "next/image";

type PageHeaderProps = {
  imageUrl: string;
  title: string;
  eyebrow?: string;
  description?: string;
  chapter?: string;
  highlights?: string[];
  imagePosition?: string;
};

export default function PageHeader({
  imageUrl,
  title,
  eyebrow = "CSF Global",
  description,
  chapter = "01",
  highlights = [],
  imagePosition = "center",
}: PageHeaderProps) {
  return (
    <header className="relative isolate flex min-h-[30rem] w-full items-center overflow-hidden border-b-8 border-primary bg-black sm:min-h-[32rem] lg:min-h-[34rem]">
      <Image
        src={imageUrl || "/images/school.jpg"}
        alt=""
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: imagePosition }}
        className="-z-30 object-cover"
      />

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.82)_42%,rgba(0,0,0,0.22)_82%),linear-gradient(0deg,rgba(0,0,0,0.72)_0%,transparent_56%)]" />
      <div className="absolute inset-y-0 left-0 w-2 bg-primary sm:w-3" />
      <div className="absolute inset-y-0 right-[18%] hidden w-px bg-white/20 lg:block" />
      <div className="absolute right-0 top-0 -z-10 hidden h-full w-[18%] bg-primary/15 lg:block" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-32 pt-14 sm:px-8 sm:pb-28 lg:grid-cols-[1fr_18rem] lg:px-4 lg:pb-32 lg:pt-16">
        <div className="max-w-4xl">
          <p className="mb-5 flex items-center gap-3 font-afacad text-xs font-bold uppercase tracking-[0.24em] text-white/75 sm:text-sm">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="font-afacad text-6xl font-bold leading-[0.84] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6.5rem]">
            {title || "Title"}
          </h1>
          {description && (
            <p className="mt-7 max-w-2xl border-l-4 border-primary pl-5 font-lato text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              {description}
            </p>
          )}
        </div>

        <div className="hidden min-h-56 flex-col justify-between border-l border-white/25 pl-8 lg:flex">
          <div>
            <p className="font-afacad text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Section
            </p>
            <p className="mt-2 font-afacad text-[7rem] font-bold leading-none tracking-[-0.08em] text-white/15">
              {chapter}
            </p>
          </div>
          <p className="max-w-48 font-afacad text-sm font-bold uppercase leading-6 tracking-[0.18em] text-white/75">
            Enabling children.
            <br />
            Empowering people.
          </p>
        </div>
      </div>

      {highlights.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-black/85 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-white/15 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-4">
            {highlights.slice(0, 3).map((highlight, index) => (
              <div
                key={highlight}
                className="flex items-center gap-3 py-3.5 sm:px-5 sm:py-5 first:sm:pl-0 last:sm:pr-0"
              >
                <span className="font-afacad text-xs font-bold text-primary">
                  0{index + 1}
                </span>
                <span className="font-afacad text-xs font-bold uppercase tracking-[0.12em] text-white sm:text-sm">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
