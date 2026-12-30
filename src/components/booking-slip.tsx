"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { doctors, site } from "@/lib/site";

const BOOK_DOCTOR = "book-doctor";
const TEAR_MS = 650; // Let the slip tear before WhatsApp opens. Browsers block new tabs after about a second.

// Fills in the doctor or service on the slip. Called by the doctor cards and the service list.
export function chooseFor(name: string) {
  dispatchEvent(new CustomEvent(BOOK_DOCTOR, { detail: name }));
}

function whatsAppLink(data: FormData) {
  const day = new Date(`${data.get("day")}T00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const message = [
    "Hello, I would like to book a visit.",
    `Name: ${String(data.get("name")).trim()}`,
    `For: ${data.get("for")}`,
    `Day: ${day}, ${data.get("time")}`,
    `Phone: ${String(data.get("phone")).trim()}`,
  ].join("\n");
  return `https://wa.me/${site.whatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

// A booking form on a tear-off slip. Sending it opens WhatsApp with the request written out;
// this website does not store or send anything itself.
export function BookingSlip() {
  const [link, setLink] = useState<string | null>(null);
  const day = useRef<HTMLInputElement>(null);
  const choice = useRef<HTMLSelectElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const now = new Date();
    const two = (value: number) => String(value).padStart(2, "0");
    if (day.current) day.current.min = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

    const onChoose = (event: Event) => {
      setLink(null);
      if (choice.current) choice.current.value = (event as CustomEvent<string>).detail;
    };
    addEventListener(BOOK_DOCTOR, onChoose);
    return () => removeEventListener(BOOK_DOCTOR, onChoose);
  }, []);

  useEffect(() => {
    if (link) done.current?.focus({ preventScroll: true });
  }, [link]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = whatsAppLink(new FormData(event.currentTarget));
    setLink(next);
    setTimeout(() => open(next, "_blank", "noopener"), TEAR_MS);
  }

  return (
    <form method="post" onSubmit={send} className="slip" data-torn={link !== null}>
      <div className="slip-pad">
        <div className="slip-under" inert={!link}>
          <p ref={done} tabIndex={-1} className="outline-none">
            Now press send in WhatsApp.
          </p>
          <p className="mt-3 text-lg font-normal tracking-normal md:text-xl">We will call you to confirm the time.</p>
        </div>

        <div data-reveal className="slip-sheet" inert={link !== null}>
          <p className="glide">
            My name is{" "}
            <input name="name" aria-label="Your name" placeholder="your name" autoComplete="name" required maxLength={80} pattern=".*\S.*" title="Your name" />
          </p>
          <p className="glide [--d:120ms]">
            and I would like to book{" "}
            <select ref={choice} name="for" aria-label="Service or doctor" required defaultValue="">
              <option value="" disabled>
                a service
              </option>
              <optgroup label="Services">
                {services.map((service) => (
                  <option key={service.name}>{service.name}</option>
                ))}
              </optgroup>
              <optgroup label="Doctors">
                {doctors.map((doctor) => (
                  <option key={doctor.name}>{doctor.name}</option>
                ))}
              </optgroup>
            </select>
          </p>
          <p className="glide [--d:240ms]">
            on <input ref={day} name="day" type="date" aria-label="Day" required />{" "}
            <span className="max-sm:mt-[0.55em] max-sm:block sm:whitespace-nowrap">
              in the{" "}
              <select name="time" aria-label="Time of day" defaultValue="morning">
                <option>morning</option>
                <option>afternoon</option>
                <option>evening</option>
              </select>
            </span>
          </p>
          <p className="glide [--d:360ms]">
            Please call me on{" "}
            <input
              name="phone"
              type="tel"
              aria-label="Your phone number"
              placeholder="your number"
              autoComplete="tel"
              required
              maxLength={24}
              pattern="(\+?[\s\(\)\-]*[0-9]){8,15}\s*"
              title="A phone number with 8 to 15 digits"
            />
          </p>
        </div>
      </div>

      <div className="slip-stub">
        {link ? (
          <>
            <a href={link} target="_blank" rel="noopener" className="button bg-green text-white">
              Open WhatsApp
            </a>
            <button type="button" onClick={() => setLink(null)} className="button border-2 border-green">
              Change details
            </button>
          </>
        ) : (
          <>
            <button type="submit" className="button bg-green text-white">
              Send on WhatsApp
            </button>
            <a href="/privacy" className="nav-link underline">
              How we use your details
            </a>
          </>
        )}
      </div>
    </form>
  );
}
