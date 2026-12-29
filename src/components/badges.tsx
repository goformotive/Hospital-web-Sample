"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Words } from "@/components/words";
import { doctors, site, telHref } from "@/lib/site";

const STIFFNESS = 26;
const DAMPING = 1.7;

// Staff badges on lanyards. Each is a small pendulum, pushed by scrolling or by the pointer.
// Pressing one turns it over to show clinic times.
export function Badges() {
  const root = useRef<HTMLUListElement>(null);
  const nudge = useRef<(index: number, amount: number) => void>(() => {});
  const [turned, setTurned] = useState<number[]>([]);

  useEffect(() => {
    const list = root.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const badges = [...list.querySelectorAll<HTMLElement>(".badge")].map((element) => ({ element, angle: 0, speed: 0 }));
    let frame = 0;
    let last = 0;
    let visible = false;
    let scroll = scrollY;
    const limit = innerWidth < 640 ? 26 : 60; // Less room to swing on phones.

    function step(now: number) {
      const elapsed = Math.min((now - last) / 1000, 0.032);
      last = now;
      let moving = false;
      for (const badge of badges) {
        badge.speed += (-STIFFNESS * badge.angle - DAMPING * badge.speed) * elapsed;
        badge.angle += badge.speed * elapsed;
        const resting = Math.abs(badge.angle) < 0.04 && Math.abs(badge.speed) < 0.2;
        if (resting) badge.angle = badge.speed = 0;
        else moving = true;
        badge.element.style.setProperty("--swing", `${badge.angle.toFixed(2)}deg`);
      }
      frame = moving && visible ? requestAnimationFrame(step) : 0;
    }

    function push(index: number, amount: number) {
      const badge = badges[index];
      badge.speed = Math.max(-limit, Math.min(limit, badge.speed + amount));
      if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    }

    nudge.current = push;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        badges.forEach((_, index) => push(index, index % 2 ? -42 : 34));
      }
      visible = entry.isIntersecting;
    });
    observer.observe(list);

    const onScroll = () => {
      const change = scrollY - scroll;
      scroll = scrollY;
      if (visible) badges.forEach((_, index) => push(index, change * (0.1 + index * 0.025) * (index % 2 ? -1 : 1)));
    };
    const onMove = (event: PointerEvent) => {
      const element = (event.target as Element).closest(".badge");
      const index = badges.findIndex((badge) => badge.element === element);
      if (index >= 0) push(index, -event.movementX * 0.9);
    };
    addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", onScroll);
      list.removeEventListener("pointermove", onMove);
    };
  }, []);

  function turn(index: number) {
    setTurned(turned.includes(index) ? turned.filter((other) => other !== index) : [...turned, index]);
    nudge.current(index, 30);
  }

  return (
    <ul ref={root} className="grid grid-cols-2 lg:grid-cols-4">
      {doctors.map((doctor, index) => {
        const isTurned = turned.includes(index);
        return (
          <li key={doctor.name} className="badge-slot">
            <div className="badge">
              <Strap />
              <div className="badge-turn" data-turned={isTurned}>
                <div className="badge-side" inert={isTurned}>
                  <div className="relative bg-pink pt-6">
                    <Cross />
                    <Image
                      src={doctor.image}
                      alt=""
                      sizes="(max-width: 1024px) 45vw, 280px"
                      className="relative aspect-[1/1.1] w-full"
                    />
                  </div>
                  <div data-reveal className="relative flex flex-1 flex-col p-4 md:p-5">
                    <h3 className="text-[clamp(1.1rem,4.4vw,1.4rem)] font-bold leading-tight">
                      <Words>{doctor.name}</Words>
                    </h3>
                    <p className="glide mt-1 [--d:220ms]">{doctor.role}</p>
                    <TurnIcon />
                  </div>
                  <button
                    type="button"
                    className="absolute inset-0 rounded-[1.4rem] focus-visible:outline-offset-[-6px]"
                    aria-label={`Clinic times for ${doctor.name}`}
                    onClick={() => turn(index)}
                  />
                </div>

                <div className="badge-side badge-back" inert={!isTurned}>
                  <button
                    type="button"
                    className="absolute inset-0 rounded-[1.4rem] focus-visible:outline-offset-[-6px]"
                    aria-label={`Back to the photo of ${doctor.name}`}
                    onClick={() => turn(index)}
                  />
                  <div className="pointer-events-none relative flex flex-1 flex-col p-4 pt-9 md:p-6 md:pt-12">
                    <p className="flex items-center gap-2 text-lg font-bold md:text-xl">
                      Floor <span className="grid size-9 place-items-center rounded-full bg-green text-white">{doctor.floor}</span>
                    </p>
                    <p className="mt-3 text-[clamp(1.05rem,4.4vw,1.75rem)] font-bold leading-tight md:mt-5">
                      {doctor.days}
                      <span className="block">{doctor.hours}</span>
                    </p>
                    <p className="mt-2 leading-snug md:mt-3">{doctor.languages}</p>
                    <a href={telHref(site.bookingPhone)} className="button pointer-events-auto mt-auto bg-green text-white">
                      Book
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Two straps looped over the rail, meeting at a clip.
function Strap() {
  return (
    <svg aria-hidden viewBox="0 0 112 108" className="badge-strap">
      <g fill="none" strokeWidth="13">
        <path className="stroke-pink" d="M14 5 56 80" />
        <path className="stroke-pink" d="M98 5 56 80" />
        <g className="stroke-white" strokeWidth="2" strokeDasharray="5 5">
          <path d="M14 5 56 80" />
          <path d="M98 5 56 80" />
        </g>
      </g>
      <rect className="fill-green" x="46" y="68" width="20" height="17" rx="4" />
      <path className="stroke-green" d="M56 84v20" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className="absolute left-[7%] top-[14%] w-[86%] text-white" fill="currentColor">
      <rect x="13" width="14" height="40" rx="7" />
      <rect y="13" width="40" height="14" rx="7" />
    </svg>
  );
}

function TurnIcon() {
  return (
    <span aria-hidden className="absolute -top-5 right-3 grid size-10 place-items-center rounded-full border-3 border-green bg-pink text-green md:-top-6 md:right-4 md:size-12">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 3.5v5.2h-5.2M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20.5v-5.2h5.2" />
      </svg>
    </span>
  );
}
