"use client";
import React, { useEffect, useRef, useState } from "react";

type TooltipState = {
  visible: boolean;
  x: number;
  y: number;
  district: string | null;
};

function formatDistrictName(id: string): string {
  return id
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function InteractiveBangladeshMap(): React.ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    district: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetch("/svg/bangladesh-map.svg")
      .then((res) => res.text())
      .then((text) => {
        if (!cancelled) setSvgContent(text);
      })
      .catch(() => {
        if (!cancelled) setSvgContent(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!svgContent || !containerRef.current) return;

    const root = containerRef.current;
    const interactiveEls = Array.from(
      root.querySelectorAll<SVGElement>(
        "path[id], polygon[id], rect[id], circle[id], ellipse[id], g[id]",
      ),
    );

    const listeners: Array<{
      el: SVGElement;
      enter: (event: Event) => void;
      move: (event: Event) => void;
      leave: () => void;
    }> = [];

    interactiveEls.forEach((el) => {
      const districtId = el.getAttribute("id");
      if (!districtId) return;

      el.classList.add("highlight-district");

      const enter = (event: Event) => {
        const mouseEvent = event as MouseEvent;
        setTooltip({
          visible: true,
          x: mouseEvent.clientX,
          y: mouseEvent.clientY,
          district: formatDistrictName(districtId),
        });
      };

      const move = (event: Event) => {
        const mouseEvent = event as MouseEvent;
        setTooltip((prev) => ({
          ...prev,
          x: mouseEvent.clientX,
          y: mouseEvent.clientY,
        }));
      };

      const leave = () => {
        setTooltip({
          visible: false,
          x: 0,
          y: 0,
          district: null,
        });
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);

      listeners.push({ el, enter, move, leave });
    });

    return () => {
      listeners.forEach(({ el, enter, move, leave }) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, [svgContent]);

  return (
    <div ref={containerRef} className="relative">
      <style>{`
        .highlight-district {
          fill: #ec1b23;
          transition: transform 180ms ease;
          transform-box: fill-box;
          transform-origin: center;
          cursor: pointer;
        }
        .highlight-district:hover {
          transform: scale(1.08);
        }
      `}</style>

      {svgContent ? (
        <div
          className="w-full h-auto"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : (
        <div className="text-sm text-gray-500">Map unavailable</div>
      )}

      {tooltip.visible && tooltip.district && (
        <div
          className="pointer-events-none fixed z-50 -translate-y-1/2"
          style={{ left: tooltip.x + 12, top: tooltip.y + 12 }}
        >
          <div className="rounded bg-white px-2 py-1 text-xs font-semibold text-black shadow-lg whitespace-nowrap">
            {tooltip.district}
          </div>
        </div>
      )}
    </div>
  );
}
