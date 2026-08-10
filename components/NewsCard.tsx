import Image from "next/image";
import Link from "next/link";

export default function NewsCard({
  id,
  image,
  date,
  title,
}: {
  id: number;
  image: string;
  date: string;
  title: string;
}) {
  return (
    <Link
      href={`/how-we-work/news-stories/${id}`}
      className="group flex flex-col shadow-md rounded-sm overflow-hidden cursor-pointer h-120"
    >
      <div className="relative flex-1 min-h-0 transition-all duration-300">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="flex flex-col h-48 items-start justify-between gap-2 p-4 bg-white group-hover:bg-black group-hover:h-56 transition-all duration-300">
        <div className="flex flex-col gap-2">
          <h5 className="text-sm font-lato font-medium text-primary">{date}</h5>
          <h2 className="text-xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300">
            {title}
          </h2>
        </div>
        <span className="text-end w-full text-lg font-lato font-medium text-primary">
          Read More →
        </span>
      </div>
    </Link>
  );
}
