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
    <div className="flex-1 h-90">
      <div className="flex flex-col gap-4 items-start px-4 py-8">
        <h5 className="text-lg font-lato font-light text-primary">{type}</h5>
        <h3 className="text-3xl font-lato font-extrabold text-secondary">
          {title}
        </h3>
        <p className="text-base text-justify font-lato font-normal text-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}
