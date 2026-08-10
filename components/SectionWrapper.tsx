import React from "react";

export default function SectionWrapper({
  title,
  backgroundColor,
  children,
}: {
  title?: string;
  backgroundColor: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex w-full relative items-center justify-center ${backgroundColor === "primary" ? "bg-primary" : backgroundColor === "secondary" ? "bg-secondary" : backgroundColor === "grey" ? "bg-[#FBFBFB]" : "bg-white"}`}
    >
      <div className="flex flex-col items-start justify-start gap-8 py-16 max-w-7xl w-full text-black">
        {title && (
          <h1
            className={`text-5xl font-afacad font-bold ${backgroundColor === "white" ? "text-primary" : backgroundColor === "grey" ? "text-primary" : "text-white"}`}
          >
            {title}
          </h1>
        )}
        {children}
      </div>
    </div>
  );
}
