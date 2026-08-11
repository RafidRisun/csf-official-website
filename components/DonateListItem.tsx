import Image from "next/image";

interface DonateListItemProps {
  url: string;
  title: string;
  description: string;
}

export default function DonateListItem({
  url,
  title,
  description,
}: DonateListItemProps) {
  return (
    <div className="flex w-full flex-col items-start gap-3 sm:flex-row sm:items-start sm:gap-4 md:gap-5">
      {/* Icon Wrapper */}
      <div className="relative shrink-0 rounded-lg bg-white/10 p-2 sm:p-2.5">
        <Image
          src={url}
          alt={title || "Donate item icon"}
          width={40}
          height={40}
          className="h-8 w-8 object-contain sm:h-10 sm:w-10"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col gap-1 sm:gap-1.5">
        <h3 className="font-lato text-base font-semibold text-white sm:text-lg md:text-xl">
          {title}
        </h3>
        <p className="font-lato text-sm font-light leading-relaxed text-gray-200 sm:text-base md:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
