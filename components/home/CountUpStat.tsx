"use client";
import { useSiteContent } from "@/sanity/lib/provider";
import { formatContent } from "@/sanity/lib/format";

import { useEffect, useRef, useState } from "react";

type CountUpStatProps = {
  description?: string;
  number?: number;
  end?: number;
  duration?: number;
};

export default function CountUpStat({
  description,
  number,
  end,
  duration = 2550,
}: CountUpStatProps) {
  const site = useSiteContent();
  const copy = site.components_home_CountUpStat;

  const containerRef = useRef<HTMLDivElement>(null);
  const targetValue = end ?? number ?? 0;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const startTime = performance.now();

        const updateCount = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(targetValue * easedProgress));

          if (progress < 1) {
            animationFrame = window.requestAnimationFrame(updateCount);
          }
        };

        animationFrame = window.requestAnimationFrame(updateCount);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, [targetValue, duration]);

  // Render purely the animated number if description is omitted (e.g., inside Marquee card)
  if (!description) {
    return <span ref={containerRef}>{count.toLocaleString("en-US")}</span>;
  }

  // Full card render layout
  return (
    <div
      ref={containerRef}
      aria-label={formatContent(copy.template__value0__plus__value1_, {
        value0: targetValue.toLocaleString("en-US"),
        value1: description,
      })}
      className="flex items-center py-6 font-lato sm:px-5 sm:py-7 first:sm:pl-0 last:sm:pr-0"
    >
      <div
        aria-hidden="true"
        className="flex flex-col text-center gap-2 items-start sm:items-center"
      >
        <p className="text-2xl font-bold leading-none tracking-[-0.025em] text-primary sm:text-4xl">
          {count.toLocaleString("en-US")}
          {copy.text__}
        </p>
        <p className="mt-2 text-xs font-regular text-black/65 sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
