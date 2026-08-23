import Image from "next/image";
import Link from "next/link";

export default function ResearchCard({
  id,
  image,
  title,
  description,
}: {
  id: number;
  image: string;
  title: string;
  description?: string;
}) {
  function truncate(text: string, maxLength: number) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trimEnd() + "...";
  }

  return (
    <Link
      href={`/how-we-work/our-research/${id}`}
      data-clickable-card
      className="group flex h-[25rem] w-full flex-col overflow-hidden border border-black/15 bg-white shadow-[6px_6px_0_0_rgba(33,30,32,0.16)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:shadow-[8px_8px_0_0_#ec1b23] sm:h-[27rem]"
    >
      {/* Image Container */}
      <div className="relative flex-1 min-h-[160px] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Content Container */}
      <div className="flex h-48 shrink-0 flex-col items-start justify-between gap-2 border-t-4 border-primary bg-white p-5 transition-colors duration-300 group-hover:bg-black sm:h-52 sm:p-6">
        <div className="flex flex-col gap-1.5 sm:gap-2 w-full overflow-hidden">
          <h2 className="line-clamp-2 font-afacad text-xl font-bold leading-tight text-black transition-colors duration-300 group-hover:text-white sm:text-2xl">
            {title}
          </h2>
          {description && (
            <p className="line-clamp-3 text-left font-lato text-xs leading-5 text-black/65 transition-colors duration-300 group-hover:text-white/65 sm:text-sm">
              {truncate(description, 117)}
            </p>
          )}
        </div>

        <span className="w-full text-right font-afacad text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors duration-300 sm:text-sm">
          Read more →
        </span>
      </div>
    </Link>
  );
}
