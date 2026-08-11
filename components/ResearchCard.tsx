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
      className="group flex flex-col shadow-md rounded-sm overflow-hidden cursor-pointer h-120"
    >
      <div className="relative flex-1 min-h-0 transition-all duration-300">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="flex flex-col h-48 items-start justify-between gap-2 p-4 bg-white group-hover:bg-black group-hover:h-56 transition-all duration-300">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300">
            {title}
          </h2>
          {description && (
            <p className="text-sm font-lato font-light text-justify text-black group-hover:text-white transition-colors duration-300">
              {truncate(description, 117)}
            </p>
          )}
        </div>
        <span className="text-end w-full text-lg font-lato font-medium text-primary">
          Read More →
        </span>
      </div>
    </Link>
  );
}
