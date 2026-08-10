import Image from "next/image";
import Link from "next/link";

export default function PeopleCard({
  id,
  image,
  name,
  position,
}: {
  id: number;
  image?: string;
  name: string;
  position: string;
}) {
  return (
    <Link
      href={`/who-we-are/our-people/${id}`}
      className="group flex flex-col shadow-md rounded-sm overflow-hidden cursor-pointer h-120"
    >
      <div className="relative flex-1 min-h-0 transition-all duration-300">
        {image ? (
          <Image src={image} alt={name} fill className="object-cover" />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gray-200">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col h-48 items-start justify-between gap-2 p-4 bg-white group-hover:bg-black group-hover:h-56 transition-all duration-300">
        <div className="flex flex-col gap-2">
          <h5 className="text-sm font-lato font-medium text-primary">{name}</h5>
          <h2 className="text-xl font-afacad font-bold text-black group-hover:text-white transition-colors duration-300">
            {position}
          </h2>
        </div>
        <span className="text-end w-full text-lg font-lato font-medium text-primary">
          See Profile →
        </span>
      </div>
    </Link>
  );
}
