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
      const districtName = formatDistrictName(districtId);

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
  }, [svgContent]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* Dynamic CSS Styles for Hover States */}
      <style>{`
        .highlight-district {
          fill: #ec1b23;
          transition: transform 180ms ease, fill 180ms ease;
          transform-box: fill-box;
          transform-origin: center;
          cursor: pointer;
        }
        .highlight-district:hover {
          transform: scale(1.08);
          fill: #c10007;
        }
      `}</style>

      {/* SVG Container with Fluid Responsive Scaling */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden flex items-center justify-center [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-h-[60vh] sm:[&_svg]:max-h-[70vh] lg:[&_svg]:max-h-[80vh] [&_svg]:block"
      >
        {svgContent ? (
          <div
            className="w-full h-auto flex justify-center"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center text-sm font-medium text-gray-400">
            Map unavailable
          </div>
        )}
      </div>

      {/* Floating Tooltip with Viewport Safeguards */}
      {tooltip.visible && tooltip.district && (
        <div
          className="pointer-events-none fixed z-50 transform transition-all duration-75 ease-out"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="rounded bg-black/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm whitespace-nowrap">
            {tooltip.district}
          </div>
        </div>
      )}
    </div>
  );
}
