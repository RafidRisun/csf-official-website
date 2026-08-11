import Image from "next/image";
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
      className="group flex flex-col justify-between p-4 shadow-md rounded-sm overflow-hidden cursor-pointer h-85 bg-white hover:bg-secondary transition-colors duration-300"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-afacad font-bold text-primary">{title}</h2>
        <p className="text-sm font-lato font-medium text-black group-hover:text-white">
          <span className="font-bold">Location:</span> {location}
        </p>
        <p className="text-sm font-lato font-medium text-black group-hover:text-white">
          <span className="font-bold">Type:</span>
          {type}
        </p>
      </div>
      <span className="text-end w-full text-lg font-lato font-medium text-primary">
        Read More →
      </span>
    </Link>
  );
}
