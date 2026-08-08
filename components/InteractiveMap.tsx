"use client";
import React, { useEffect, useRef, useState } from "react";

type TooltipState = {
  visible: boolean;
  x: number;
  y: number;
  country?: string | null;
};

const COUNTRY_NAMES = ["Bangladesh", "Nepal", "Indonesia", "Australia"];

export default function InteractiveMap(): React.ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    country: null,
  });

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

  useEffect(() => {
    if (!svgContent || !containerRef.current) return;

    const root = containerRef.current;
    // After injecting SVG markup, attach event listeners to .highlight-country paths
    const els = Array.from(
      root.querySelectorAll<SVGElement>(".highlight-country"),
    );

    const listeners: Array<{
      el: Element;
      enter: (e: Event) => void;
      move: (e: Event) => void;
      leave: (e: Event) => void;
    }> = [];

    els.forEach((el, i) => {
      // If SVG doesn't already provide a name, assign from our list by order
      if (!el.getAttribute("data-country")) {
        const name = COUNTRY_NAMES[i] ?? `Country ${i + 1}`;
        el.setAttribute("data-country", name);
      }

      const enter = (ev: Event) => {
        const me = ev as MouseEvent;
        setTooltip({
          visible: true,
          x: me.clientX,
          y: me.clientY,
          country: el.getAttribute("data-country"),
        });
      };

      const move = (ev: Event) => {
        const me = ev as MouseEvent;
        setTooltip((t) => ({ ...t, x: me.clientX, y: me.clientY }));
      };

      const leave = () =>
        setTooltip({ visible: false, x: 0, y: 0, country: null });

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
      {/* Global styles for highlighted countries and tooltip behavior */}
      <style>{`
        .highlight-country{ fill: #ec1b23; transition: transform 180ms ease, transform-origin 180ms ease; transform-box: fill-box; transform-origin: center; cursor: pointer; }
        .highlight-country:hover{ transform: scale(1.08); }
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

      {tooltip.visible && (
        <div
          className="pointer-events-none fixed z-50 transform -translate-y-1/2"
          style={{ left: tooltip.x + 12, top: tooltip.y + 12 }}
        >
          <div className="bg-white text-black text-xs font-semibold px-2 py-1 rounded shadow-lg whitespace-nowrap">
            {tooltip.country}
          </div>
        </div>
      )}
    </div>
  );
}
