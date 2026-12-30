import Image from "next/image";
import { Words } from "@/components/words";
import { bookHref } from "@/lib/site";
import child from "@/photos/child.jpg";
import care from "@/photos/hero-care.jpg";
import family from "@/photos/hero-family.jpg";
import newborn from "@/photos/hero-newborn.jpg";
import surgeon from "@/photos/surgeon.jpg";

// Left to right along the edge of the sun. The two outer ones only show on wide screens.
const photos = [
  { image: newborn, alt: "A newborn asleep", place: "far", side: -1 },
  { image: child, alt: "A smiling child", place: "near", side: -1 },
  { image: family, alt: "A father holding his baby son", place: "top", side: 0 },
  { image: care, alt: "A doctor listening to an older patient's heart", place: "near", side: 1 },
  { image: surgeon, alt: "Surgeons at work", place: "far", side: 1 },
];

export function SunriseHero() {
  return (
    <section className="hero">
      <div className="hero-sky">
        <div className="sun" />
        {photos.map(({ image, alt, place, side }, index) => (
          <div
            key={alt}
            className={`orbit orbit-${place}`}
            style={{ "--side": side, "--wait": photos.length - 1 - index } as React.CSSProperties}
          >
            <Image src={image} alt={alt} preload={place !== "far"} sizes="(orientation: portrait) 60vw, 24rem" />
          </div>
        ))}
        <div className="hero-words">
          <h1 className="hero-title">
            <Words>Better days</Words> <br />
            <Words>start here.</Words>
          </h1>
          <div className="hero-actions glide [--d:500ms]">
            <a href={bookHref} className="button bg-green text-white">
              Book a visit
            </a>
            <p className="font-bold">Emergency open 24 hours</p>
          </div>
        </div>
      </div>
    </section>
  );
}
