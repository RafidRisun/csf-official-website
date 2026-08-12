import React from "react";

type BackgroundColor = "primary" | "secondary" | "grey" | "white" | string;

export default function SectionWrapper({
  title,
  backgroundColor = "white",
  children,
}: {
  title?: string;
  backgroundColor: BackgroundColor;
  children: React.ReactNode;
}) {
  // Mapping background colors to Tailwind utility classes
  const bgMap: Record<string, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    grey: "bg-[#FBFBFB]",
    white: "bg-white",
  };

  // Mapping corresponding text colors for section title contrast
  const titleColorMap: Record<string, string> = {
    primary: "text-white",
    secondary: "text-white",
    grey: "text-primary",
    white: "text-primary",
  };

  const currentBgClass = bgMap[backgroundColor] || "bg-white";
  const currentTitleColorClass =
    titleColorMap[backgroundColor] || "text-primary";

  return (
    <section
      className={`relative flex w-full items-center justify-center ${currentBgClass}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-start gap-4 sm:gap-6 lg:gap-8 py-8  sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-4 text-black">
        {title && (
          <h1
            className={`font-afacad text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl ${currentTitleColorClass}`}
          >
            {title}
          </h1>
        )}
        {children}
      </div>
    </section>
  );
}
