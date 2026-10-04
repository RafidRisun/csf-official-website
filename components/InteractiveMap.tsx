"use client";
import { useSiteContent } from "@/sanity/lib/provider";

import React, { useEffect, useRef, useState } from "react";

type TooltipState = {
  visible: boolean;
  x: number;
  y: number;
  country?: string | null;
};

export default function InteractiveMap(): React.ReactElement {
  const site = useSiteContent();
  const copy = site.components_InteractiveMap;
  const countries = copy.countries;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    country: null,
  });

  // Fetch Earth Map SVG
  useEffect(() => {
    let cancelled = false;
    fetch("/svg/earth-map.svg")
      .then((r) => r.text())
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

  // Attach Event Listeners to Highlighted Paths
  useEffect(() => {
    if (!svgContent || !containerRef.current) return;

    const root = containerRef.current;
    const els = Array.from(
      root.querySelectorAll<SVGElement>(".highlight-country"),
    );

    const listeners: Array<{
      el: SVGElement;
      enter: (e: Event) => void;
      move: (e: Event) => void;
      leave: () => void;
      click: (e: Event) => void;
    }> = [];

    els.forEach((el, i) => {
      if (!el.getAttribute("data-country")) {
        const name = countries[i]?.code ?? "";
        el.setAttribute("data-country", name);
      }

      const code = el.getAttribute("data-country");
      const countryName =
        countries.find((country) => country.code === code)?.label || "";

      const updateTooltipPosition = (me: MouseEvent | TouchEvent) => {
        let clientX = 0;
        let clientY = 0;

        if ("touches" in me && me.touches.length > 0) {
          clientX = me.touches[0].clientX;
          clientY = me.touches[0].clientY;
        } else if ("clientX" in me) {
          clientX = (me as MouseEvent).clientX;
          clientY = (me as MouseEvent).clientY;
        }

        // Clamp tooltip inside window bounds to prevent overflow on mobile
        const clampedX = Math.min(clientX + 12, window.innerWidth - 120);
        const clampedY = Math.max(clientY - 40, 10);

        setTooltip({
          visible: true,
          x: clampedX,
          y: clampedY,
          country: countryName,
        });
      };

      const enter = (ev: Event) => {
        updateTooltipPosition(ev as MouseEvent);
        setActiveCountry(countryName);
      };

      const move = (ev: Event) => {
        updateTooltipPosition(ev as MouseEvent);
      };

      const leave = () => {
        setTooltip({ visible: false, x: 0, y: 0, country: null });
        setActiveCountry(null);
      };

      const click = (ev: Event) => {
        ev.stopPropagation();
        updateTooltipPosition(ev as MouseEvent);
        setActiveCountry(countryName);
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      el.addEventListener("click", click);
      el.addEventListener("touchstart", click, { passive: true });

      listeners.push({ el, enter, move, leave, click });
    });

    // Dismiss tooltip on outside click (mobile usability)
    const handleOutsideClick = () => {
      setTooltip({ visible: false, x: 0, y: 0, country: null });
      setActiveCountry(null);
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
  }, [svgContent, countries]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center bg-white p-2 sm:p-4 md:p-6 ">
      {/* Styles for map highlights and transitions */}
      <style>
        {
          "\n        .highlight-country {\n          fill: #ec1b23;\n          transition: transform 180ms ease, fill 180ms ease, opacity 180ms ease;\n          transform-box: fill-box;\n          transform-origin: center;\n          cursor: pointer;\n        }\n        .highlight-country:hover, .highlight-country.active {\n          transform: scale(1.12);\n          fill: #c10007;\n        }\n      "
        }
      </style>

      {/* Map SVG Container */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden flex items-center justify-center [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-h-[60vh] sm:[&_svg]:max-h-[70vh] [&_svg]:block"
      >
        {svgContent ? (
          <div
            className="w-full h-auto flex justify-center"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center rounded-md bg-gray-50 text-sm font-medium text-gray-400">
            {copy.text_Loading_Map___}
          </div>
        )}
      </div>

      {/* Floating Tooltip */}
      {tooltip.visible && (
        <div
          className="pointer-events-none fixed z-50 transform transition-all duration-75 ease-out"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="border border-white/20 bg-black/90 px-3 py-1.5 text-xs font-semibold text-white">
            {tooltip.country}
          </div>
        </div>
      )}

      {/* Mobile/Tablet Country Pills Legend */}
      <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2 pt-2 sm:hidden">
        <span className="w-full text-center text-xs font-medium text-gray-500 mb-1">
          {copy.text_Active_Global_Focus_}
        </span>
        {countries.map(({ label: name }) => {
          const isActive = activeCountry === name;
          return (
            <button
              key={name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveCountry(name);
                setTooltip({
                  visible: true,
                  x: window.innerWidth / 2 - 40,
                  y: 120,
                  country: name,
                });
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                isActive
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
