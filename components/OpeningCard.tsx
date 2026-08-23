import Link from "next/link";

export default function OpeningCard({
  id,
  title,
  location,
  type,
}: {
  id: number;
  title: string;
  location: string;
  type: string;
}) {
  return (
    <Link
      href={`/work-with-us/volunteering/${id}`}
      data-clickable-card
      className="group flex min-h-[16rem] w-full flex-col justify-between overflow-hidden border border-black/15 border-t-4 border-t-primary bg-white p-5 shadow-[6px_6px_0_0_rgba(33,30,32,0.16)] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-[8px_8px_0_0_#ec1b23] sm:min-h-[18rem] sm:p-6"
    >
      {/* Position Details */}
      <div className="flex flex-col gap-3">
        <h2 className="text-xl sm:text-2xl font-afacad font-bold text-primary group-hover:text-white transition-colors duration-300 line-clamp-3">
          {title}
        </h2>
        <div className="flex flex-col gap-1 text-sm sm:text-base font-lato font-medium text-gray-900 group-hover:text-white transition-colors duration-300">
          <p>
            <span className="font-bold">Location:</span> {location}
          </p>
          <p>
            <span className="font-bold">Type:</span> {type}
          </p>
        </div>
      </div>

      {/* Action CTA */}
      <span className="text-right w-full text-base sm:text-lg font-lato font-medium text-primary group-hover:text-white transition-colors duration-300 pt-4">
        Read More &rarr;
      </span>
    </Link>
  );
}
