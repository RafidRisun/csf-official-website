export default function CoresCard({
  type,
  title,
  description,
}: {
  type: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex-1">
      <div className="flex flex-col gap-2 sm:gap-4 items-start px-4 py-4 sm:py-8">
        <h5 className="text-sm sm:text-base md:text-lg font-lato font-light text-primary">
          {type}
        </h5>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-lato font-extrabold text-secondary">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-justify font-lato font-normal text-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}
