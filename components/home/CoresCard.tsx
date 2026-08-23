export default function CoresCard({
  type,
  title,
  description,
}: {
  type: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-72 flex-col justify-between border-b border-black bg-white p-6 md:min-h-80 sm:p-8 lg:border-r">
      <div>
        <p className="mb-6 flex items-center gap-3 font-afacad text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          {type}
        </p>
        <h3 className="font-afacad text-2xl font-bold leading-tight text-secondary sm:text-3xl">
          {title}
        </h3>
      </div>
      <p className="mt-6 font-lato text-sm leading-7 text-black/65 sm:text-base">
        {description}
      </p>
    </div>
  );
}
