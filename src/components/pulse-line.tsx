"use client";

import { useEffect, useRef, useState } from "react";
import { RunButton } from "@/components/run-button";
import { Words } from "@/components/words";
import { services } from "@/lib/services";

const STOP_MS = 4200; // Time on each service, including drawing it.
const CHOSEN_STOP_MS = 10000; // Longer stop after a visitor picks one.

// A heartbeat line that crosses the screen and draws the body part for each service in one stroke.
export function PulseLine({ headingClass }: { headingClass: string }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [picked, setPicked] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => {
        setPicked(false);
        setPrevious(active);
        setActive((active + 1) % services.length);
      },
      picked ? CHOSEN_STOP_MS : STOP_MS,
    );
    return () => clearTimeout(timer);
  }, [active, picked, playing, visible]);

  function pick(index: number) {
    setPicked(true);
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  }

  const now = services[active];
  const before = previous === null ? null : services[previous];

  return (
    <div ref={root}>
      <div data-reveal className="page flex items-center gap-4">
        <h2 className={headingClass}>
          <Words>What we treat</Words>
        </h2>
        <RunButton
          playing={playing}
          name="drawings"
          onToggle={() => setPlaying(!playing)}
          className="border-green hover:bg-green hover:text-white"
        />
      </div>

      <svg data-reveal aria-hidden viewBox="0 0 400 270" className="trace">
        <path d="M-3000 230H0M400 230H3400" />
        {before && (
          <g key={`out-${before.name}`} className="trace-out">
            <path d={before.line} pathLength="1" />
            {before.detail && <path d={before.detail} pathLength="1" />}
          </g>
        )}
        <g key={now.name} className="trace-in">
          <path d={now.line} pathLength="1" />
          {now.detail && <path d={now.detail} pathLength="1" className="trace-detail" />}
          <circle r="10" className="trace-pen" style={{ offsetPath: `path("${now.line}")` }} />
        </g>
      </svg>

      <ul data-reveal className="page grid grid-cols-2 gap-x-2 gap-y-1 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
        {services.map((service, index) => (
          <li key={service.name} className="glide" style={{ "--d": `${index * 50}ms` } as React.CSSProperties}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => pick(index)}
              className="service"
            >
              <strong>{service.name}</strong>
              <span>{service.plain}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
