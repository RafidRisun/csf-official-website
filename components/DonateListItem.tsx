import Image from "next/image";

export default function DonateListItem({
  url,
  title,
  description,
}: {
  url: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 items-center justify-center">
      <Image
        src={url}
        alt="donate item"
        width={50}
        height={50}
        className="w-10 h-10 mx-2 object-contain"
      />
      <div className="flex flex-col gap-2">
        <h3 className="font-lato font-semibold text-lg text-white">{title}</h3>
        <p className="text-lg font-lato font-light text-justify leading-6 text-white">
          {description}
        </p>
      </div>
    </div>
  );
}
