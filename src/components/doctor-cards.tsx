"use client";

import Image from "next/image";
import { useState } from "react";
import { chooseFor } from "@/components/booking-slip";
import { Words } from "@/components/words";
import { bookHref, doctors } from "@/lib/site";

// Cards that rise into place one after another. Pressing one turns it over to show clinic times.
export function DoctorCards() {
  const [turned, setTurned] = useState<number[]>([]);

  function turn(index: number) {
    setTurned(turned.includes(index) ? turned.filter((other) => other !== index) : [...turned, index]);
  }

  return (
    <ul data-reveal className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
      {doctors.map((doctor, index) => {
        const isTurned = turned.includes(index);
        return (
          <li key={doctor.name} className="glide" style={{ "--d": `${index * 110}ms` } as React.CSSProperties}>
            <div className="doctor-card">
              <div className="card-turn" data-turned={isTurned}>
                <div className="card-side" inert={isTurned}>
                  <div className="relative bg-pink pt-4">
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
                    <p className="glide mt-3 leading-snug [--d:320ms]">
                      <strong className="block">{doctor.degrees}</strong>
                      {doctor.years} years in practice
                    </p>
                    <TurnIcon />
                  </div>
                  <button
                    type="button"
                    className="absolute inset-0 rounded-[1.4rem] focus-visible:outline-offset-[-6px]"
                    aria-label={`Clinic times for ${doctor.name}`}
                    onClick={() => turn(index)}
                  />
                </div>

                <div className="card-side card-back" inert={!isTurned}>
                  <button
                    type="button"
                    className="absolute inset-0 rounded-[1.4rem] focus-visible:outline-offset-[-6px]"
                    aria-label={`Back to the photo of ${doctor.name}`}
                    onClick={() => turn(index)}
                  />
                  <div className="pointer-events-none relative flex flex-1 flex-col p-4 md:p-6">
                    <p className="flex items-center gap-2 text-lg font-bold md:text-xl">
                      Floor <span className="grid size-9 place-items-center rounded-full bg-green text-white">{doctor.floor}</span>
                    </p>
                    <p className="mt-3 text-[clamp(1.05rem,4.4vw,1.75rem)] font-bold leading-tight md:mt-5">
                      {doctor.days}
                      <span className="block">{doctor.hours}</span>
                    </p>
                    <p className="mt-2 leading-snug md:mt-3">{doctor.languages}</p>
                    <a
                      href={bookHref}
                      onClick={() => chooseFor(doctor.name)}
                      className="button pointer-events-auto mt-auto bg-green text-white"
                    >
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
