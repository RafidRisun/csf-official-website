"use client";

import { useEffect, useRef, useState } from "react";

type CountUpStatProps = {
  description: string;
  number: number;
};

const COUNT_DURATION_MS = 750;

export default function CountUpStat({ description, number }: CountUpStatProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrame = 0;

    // if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    //   animationFrame = window.requestAnimationFrame(() => setCount(number));
    //   return () => window.cancelAnimationFrame(animationFrame);
    // }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const startTime = performance.now();

        const updateCount = (currentTime: number) => {
          const progress = Math.min(
            (currentTime - startTime) / COUNT_DURATION_MS,
            1,
          );
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(number * easedProgress));

          if (progress < 1) {
            animationFrame = window.requestAnimationFrame(updateCount);
          }
        };

        animationFrame = window.requestAnimationFrame(updateCount);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, [number]);

  return (
    <div
      ref={containerRef}
      aria-label={`${number.toLocaleString("en-US")} plus ${description}`}
      className="flex items-center py-6 font-lato sm:px-5 sm:py-7 first:sm:pl-0 last:sm:pr-0"
    >
      <div aria-hidden="true">
        <p className="text-3xl font-bold leading-none tracking-[-0.025em] text-primary sm:text-4xl">
          {count.toLocaleString("en-US")}+
        </p>
        <p className="mt-2 text-xs font-light text-black/65 sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
