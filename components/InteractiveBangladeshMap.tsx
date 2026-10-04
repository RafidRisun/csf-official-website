"use client";
import { useSiteContent } from "@/sanity/lib/provider";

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
  const site = useSiteContent();
  const copy = site.components_InteractiveBangladeshMap;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    district: null,
  });

  // Fetch Bangladesh Map SVG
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

  // Attach Event Listeners to Map Districts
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
      click: (event: Event) => void;
    }> = [];

    interactiveEls.forEach((el) => {
      const districtId = el.getAttribute("id");
      if (!districtId) return;

      el.classList.add("highlight-district");
      const districtName =
        copy.districts.find((district) => district.code === districtId)
          ?.label || formatDistrictName(districtId);

      const updateTooltipPosition = (e: MouseEvent | TouchEvent) => {
        let clientX = 0;
        let clientY = 0;

        if ("touches" in e && e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        } else if ("clientX" in e) {
          clientX = (e as MouseEvent).clientX;
          clientY = (e as MouseEvent).clientY;
        }

        // Clamp tooltip coordinates within viewport bounds to prevent mobile overflow
        const clampedX = Math.min(clientX + 12, window.innerWidth - 130);
        const clampedY = Math.max(clientY - 35, 10);

        setTooltip({
          visible: true,
          x: clampedX,
          y: clampedY,
          district: districtName,
        });
      };

      const enter = (event: Event) => {
        updateTooltipPosition(event as MouseEvent);
      };

      const move = (event: Event) => {
        updateTooltipPosition(event as MouseEvent);
      };

      const leave = () => {
        setTooltip({
          visible: false,
          x: 0,
          y: 0,
          district: null,
        });
      };

      const click = (event: Event) => {
        event.stopPropagation();
        updateTooltipPosition(event as MouseEvent);
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      el.addEventListener("click", click);
      el.addEventListener("touchstart", click, { passive: true });

      listeners.push({ el, enter, move, leave, click });
    });

    // Dismiss tooltip on touch/click outside (mobile usability)
    const handleOutsideClick = () => {
      setTooltip({
        visible: false,
        x: 0,
        y: 0,
        district: null,
      });
    };

    window.addEventListener("click", handleOutsideClick);

    return () => {
      window.removeEventListener("click", handleOutsideClick);
      listeners.forEach(({ el, enter, move, leave, click }) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
        el.removeEventListener("click", click);
        el.removeEventListener("touchstart", click);
      });
    };
  }, [svgContent, copy.districts]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* Dynamic CSS Styles for Hover States */}
      <style>
        {
          "\n        .highlight-district {\n          fill: #ec1b23;\n          transition: transform 180ms ease, fill 180ms ease;\n          transform-box: fill-box;\n          transform-origin: center;\n          cursor: pointer;\n        }\n        .highlight-district:hover {\n          transform: scale(1.08);\n          fill: #c10007;\n        }\n      "
        }
      </style>

      {/* SVG Container with Fluid Responsive Scaling */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden flex items-center justify-center [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-h-[60vh] sm:[&_svg]:max-h-[70vh] lg:[&_svg]:max-h-[80vh] [&_svg]:block"
      >
        {svgContent ? (
          <div
            className="w-full h-auto flex justify-center"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center text-sm font-medium text-gray-400">
            {copy.text_Map_unavailable}
          </div>
        )}
      </div>

      {/* Floating Tooltip with Viewport Safeguards */}
      {tooltip.visible && tooltip.district && (
        <div
          className="pointer-events-none fixed z-50 transform transition-all duration-75 ease-out"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="border border-white/20 bg-black/90 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap">
            {tooltip.district}
          </div>
        </div>
      )}
    </div>
  );
}
