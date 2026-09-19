import type { ResourceItem } from "@/constants/resources";
import Image from "next/image";
import Link from "next/link";

type ResourceCardProps = {
  category: string;
  resource: ResourceItem;
};

export default function ResourceCard({
  category,
  resource,
}: ResourceCardProps) {
  return (
    <Link
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-[26rem] w-full min-w-0 max-w-full cursor-pointer flex-col overflow-hidden bg-white shadow-md transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-[28rem] lg:h-[30rem]"
    >
      <div className="relative min-h-[160px] flex-1 overflow-hidden bg-[#f4f4f4]">
        {!resource.thumbnail ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-secondary text-center text-white">
            <span className="border-2 border-white px-5 py-7 font-lato text-4xl font-black tracking-[-0.05em]">
              {resource.format}
            </span>
            <span className="mt-5 h-1 w-16 bg-primary" aria-hidden="true" />
            <span className="mt-4 px-6 font-lato text-xs font-bold uppercase tracking-[0.16em] text-white/65">
              Open resource
            </span>
          </div>
        ) : (
          <Image
            src={resource.thumbnail || resource.href}
            alt={resource.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`transition-transform duration-500 ease-out group-hover:scale-105 ${
              category === "Posters"
                ? "object-contain p-3"
                : "object-cover"
            }`}
          />
        )}
        <span className="absolute left-3 top-3 bg-primary px-2.5 py-1 font-lato text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
          {resource.format}
        </span>
      </div>

      <div className="flex h-44 w-full min-w-0 shrink-0 flex-col items-start justify-between gap-2 overflow-hidden bg-white p-4 transition-colors duration-300 group-hover:bg-black sm:p-5 md:h-48">
        <div className="flex w-full min-w-0 flex-col gap-1.5 overflow-hidden sm:gap-2">
          <div className="flex items-center justify-between font-lato text-xs font-semibold uppercase tracking-wider text-primary">
            <span>{category}</span>
            <span className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
              {resource.year}
            </span>
          </div>

          <h2 className="line-clamp-2 break-words font-afacad text-lg font-bold text-black transition-colors duration-300 group-hover:text-white sm:text-xl md:line-clamp-3">
            {resource.title}
          </h2>

          {resource.description && (
            <p className="line-clamp-2 h-0 overflow-hidden break-words font-lato text-xs text-gray-300 opacity-0 transition-opacity duration-300 md:h-10 md:group-hover:opacity-100">
              {resource.description}
            </p>
          )}
        </div>

        <span className="w-full text-right font-lato text-base font-medium text-primary transition-colors duration-300 sm:text-lg">
          View Resource &rarr;
        </span>
      </div>
    </Link>
  );
}
