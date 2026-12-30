"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { chooseFor } from "@/components/booking-slip";
import { Words } from "@/components/words";
import { services } from "@/lib/services";
import { bookHref } from "@/lib/site";

// A list of services beside one photo. Pointing at a service lights it up and wipes its photo in.
// Where there is no pointer, the service passing the middle of the screen is the one lit up.
export function ServiceList({ headingClass }: { headingClass: string }) {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });
  const list = useRef<HTMLUListElement>(null);

  function show(index: number) {
    setShown((now) => (now.active === index ? now : { active: index, previous: now.active }));
  }

  useEffect(() => {
    const scrolls = matchMedia("(hover: none), (max-width: 63.99rem)");
    let observer: IntersectionObserver | undefined;
    function start() {
      observer?.disconnect();
      if (!scrolls.matches || !list.current) return;
      const rows = [...list.current.children];
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) show(rows.indexOf(entry.target));
        },
        { rootMargin: "-60% 0px -39.5% 0px" },
      );
      for (const row of rows) observer.observe(row);
    }
    start();
    scrolls.addEventListener("change", start);
    return () => {
      observer?.disconnect();
      scrolls.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="page">
      <h2 data-reveal className={`${headingClass} mb-6 lg:mb-10`}>
        <Words>What we treat</Words>
      </h2>
      <div className="services">
        <div aria-hidden className="service-photos">
          <div className="service-frame" data-from={active > previous ? "below" : "above"}>
            {services.map(({ name, image, position }, index) => (
              <Image
                key={name}
                src={image}
                alt=""
                sizes="(min-width: 64rem) 34rem, 100vw"
                data-state={index === active ? "active" : index === previous ? "previous" : undefined}
                style={{ objectPosition: position }}
              />
            ))}
            <span key={active} className="service-tag">
              {services[active].plain}
            </span>
          </div>
        </div>
        <ul ref={list} data-reveal>
          {services.map(({ name, plain, line }, index) => (
            <li key={name} className="glide" style={{ "--d": `${index * 45}ms` } as React.CSSProperties}>
              <a
                href={bookHref}
                className="service"
                data-active={index === active}
                onPointerEnter={(event) => event.pointerType === "mouse" && show(index)}
                onFocus={() => show(index)}
                onClick={() => chooseFor(name)}
              >
                <svg aria-hidden viewBox="70 10 260 260" className="service-icon">
                  <path d={line} />
                </svg>
                <strong>{name}</strong>
                <span>{plain}</span>
                <svg aria-hidden viewBox="0 0 24 24" className="service-arrow">
                  <path d="M3 12H21M14 5L21 12L14 19" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
