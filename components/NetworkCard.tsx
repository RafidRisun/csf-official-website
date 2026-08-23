import Link from "next/link";

export default function NetworkCard({
  id,
  title,
  description,
}: {
  id: number;
  title: string;
  description?: string;
}) {
  return (
    <Link
      href={`/who-we-are/our-network/${id}`}
      data-clickable-card
      className="group flex min-h-[16rem] w-full flex-col justify-between overflow-hidden border border-black/15 border-t-4 border-t-primary bg-white p-5 shadow-[6px_6px_0_0_rgba(33,30,32,0.16)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-[8px_8px_0_0_#ec1b23] sm:min-h-[18rem] sm:p-6"
    >
      {/* Content Section */}
      <div className="flex flex-col gap-2.5 sm:gap-3">
        <h2 className="text-xl sm:text-2xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300 line-clamp-2">
          {title}
        </h2>
        {description && (
          <p className="text-xs sm:text-sm font-lato font-normal sm:font-medium text-gray-700 group-hover:text-white/90 transition-colors duration-300 line-clamp-4">
            {description}
          </p>
        )}
      </div>

      {/* Action CTA */}
      <span className="text-right w-full text-base sm:text-lg font-lato font-medium text-primary group-hover:text-white transition-colors duration-300 pt-4">
        Read More &rarr;
      </span>
    </Link>
  );
}
