import Image from "next/image";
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
      className="flex flex-col justify-between p-4 shadow-md rounded-sm overflow-hidden cursor-pointer h-85 text-black bg-white hover:text-white hover:bg-secondary transition-colors duration-300"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-afacad font-bold">{title}</h2>
        {description && (
          <p className="text-sm font-lato font-medium">{description}</p>
        )}
      </div>
      <span className="text-end w-full text-lg font-lato font-medium text-primary">
        Read More →
      </span>
    </Link>
  );
}
