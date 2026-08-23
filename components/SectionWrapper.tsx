import React from "react";

type BackgroundColor = "primary" | "secondary" | "grey" | "white" | string;

export default function SectionWrapper({
  title,
  backgroundColor = "white",
  compact = false,
  children,
}: {
  title?: string;
  backgroundColor: BackgroundColor;
  compact?: boolean;
  children: React.ReactNode;
}) {
  // Mapping background colors to Tailwind utility classes
  const bgMap: Record<string, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    grey: "bg-[#F1F1F1]",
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
  const accentClass =
    backgroundColor === "primary" ? "bg-secondary" : "bg-primary";
  const spacingClass = compact
    ? "gap-4 px-4 py-7 sm:gap-5 sm:px-6 sm:py-8 lg:gap-6 lg:px-4 lg:py-10"
    : "gap-5 px-4 py-14 sm:gap-7 sm:px-6 sm:py-20 lg:gap-9 lg:px-4 lg:py-24";

  return (
    <section
      className={`relative flex w-full items-center justify-center border-y border-black/5 ${currentBgClass}`}
    >
      <div
        className={`mx-auto flex w-full max-w-7xl flex-col items-start justify-start text-black ${spacingClass}`}
      >
        {title && (
          <div className="flex items-center gap-4">
            <span
              className={`h-8 w-2 sm:h-10 ${accentClass}`}
              aria-hidden="true"
            />
            <h2
              className={`font-afacad text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:text-5xl ${currentTitleColorClass}`}
            >
              {title}
            </h2>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
