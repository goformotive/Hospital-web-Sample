"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RunButton } from "@/components/run-button";
import { Words } from "@/components/words";
import { floors } from "@/lib/site";

const DOOR_MS = 620;
const FLOOR_MS = 420;
const STOP_MS = 3800; // Time at each floor when the lift runs by itself.
const CHOSEN_STOP_MS = 10000; // Longer stop after a visitor picks a floor.

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function Lift() {
  const [position, setPosition] = useState(0);
  const [chosen, setChosen] = useState(0);
  const [open, setOpen] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [picked, setPicked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const trip = useRef(0);
  const heading = useRef(1); // 1 going up, -1 going down.

  async function ride(to: number) {
    const id = ++trip.current;
    setChosen(to);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = to;
      setPosition(to);
      return;
    }
    if (to !== current.current) {
      setOpen(false);
      await wait(DOOR_MS);
      while (id === trip.current && current.current !== to) {
        current.current += Math.sign(to - current.current);
        setPosition(current.current);
        await wait(FLOOR_MS);
      }
    }
    if (id === trip.current) setOpen(true);
  }

  function rideOn() {
    const from = current.current;
    if (from === floors.length - 1) heading.current = -1;
    if (from === 0) heading.current = 1;
    setPicked(false);
    ride(from + heading.current);
  }

  function pick(index: number) {
    setPicked(true);
    ride(index);
  }

  // Fetch the photos as the lift approaches the screen, and only run it while it is in view.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        for (const image of element.querySelectorAll("img")) image.loading = "eager";
        near.disconnect();
      },
      { rootMargin: "500px" },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.5 },
    );
    near.observe(element);
    seen.observe(element);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  const direction = Math.sign(chosen - position);

  return (
    <div>
      <div className="flex min-h-32 items-center gap-3 sm:min-h-0 sm:gap-4 md:gap-7">
        <div aria-hidden className="lift-display">
          <span>{floors[position].level}</span>
          <svg viewBox="0 0 24 24" className={direction ? "" : "opacity-0"} fill="currentColor">
            <path d={direction < 0 ? "M3 7h18l-9 12z" : "M3 17h18L12 5z"} />
          </svg>
        </div>
        <div data-reveal aria-live={picked || !playing ? "polite" : "off"}>
          <h3 className="text-[clamp(1.5rem,5vw,3.75rem)] font-bold leading-none tracking-[-0.03em]">
            <Words key={chosen}>{floors[chosen].name}</Words>
          </h3>
          <p key={chosen} className="glide mt-2 [--d:180ms] leading-snug sm:text-lg md:text-xl">{floors[chosen].text}</p>
        </div>
        <RunButton
          playing={playing}
          name="lift"
          onToggle={() => setPlaying(!playing)}
          className="border-white hover:bg-white hover:text-green"
        />
      </div>

      <div ref={root} className="lift-shaft" data-open={open}>
        <div
          className="lift-floors"
          style={{ transform: `translateY(${(-(floors.length - 1 - position) * 100) / floors.length}%)` }}
        >
          {floors.toReversed().map((floor) => (
            <div key={floor.level} className="relative flex-1 border-b-[14px] border-white">
              <Image
                src={floor.image}
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: floor.position }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden className="lift-door left-0" />
        <div aria-hidden className="lift-door right-0" />
      </div>

      <div role="group" aria-label="Choose a floor" className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 md:grid-cols-3 lg:grid-cols-6">
        {floors.map((floor, index) => (
          <button
            key={floor.level}
            type="button"
            aria-pressed={chosen === index}
            onClick={() => pick(index)}
            className="lift-button"
          >
            <span>
              {floor.level}
              {/* This ring is the timer: when it has drawn itself, the lift moves on. */}
              {playing && open && chosen === index && (
                <svg
                  aria-hidden
                  viewBox="0 0 60 60"
                  className="lift-timer"
                  data-paused={!visible}
                  style={{ animationDuration: `${picked ? CHOSEN_STOP_MS : STOP_MS}ms` }}
                  onAnimationEnd={rideOn}
                >
                  <circle cx="30" cy="30" r="28" pathLength="1" />
                </svg>
              )}
            </span>
            {floor.name}
          </button>
        ))}
      </div>
    </div>
  );
}
