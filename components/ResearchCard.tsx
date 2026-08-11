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
      className="group flex flex-col h-[26rem] sm:h-[28rem] lg:h-[30rem] w-full shadow-md rounded-sm overflow-hidden bg-white cursor-pointer transition-all duration-300 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="relative flex-1 min-h-[160px] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content Container */}
      <div className="flex flex-col h-44 md:h-48 md:group-hover:h-56 items-start justify-between gap-2 p-4 sm:p-5 bg-white group-hover:bg-black transition-all duration-300 shrink-0">
        <div className="flex flex-col gap-1.5 sm:gap-2 w-full overflow-hidden">
          <h2 className="text-lg sm:text-xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300 line-clamp-2">
            {title}
          </h2>
          {description && (
            <p className="text-xs sm:text-sm font-lato font-light text-left sm:text-justify text-gray-800 group-hover:text-gray-200 transition-colors duration-300 line-clamp-3">
              {truncate(description, 117)}
            </p>
          )}
        </div>

        <span className="text-right w-full text-base sm:text-lg font-lato font-medium text-primary transition-colors duration-300">
          Read More &rarr;
        </span>
      </div>
    </Link>
  );
}
