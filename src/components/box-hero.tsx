import Image, { type StaticImageData } from "next/image";
import { LogoMark } from "@/components/logo";
import { Words } from "@/components/words";
import { site, telHref } from "@/lib/site";
import care from "@/photos/hero-care.jpg";
import family from "@/photos/hero-family.jpg";
import newborn from "@/photos/hero-newborn.jpg";

// A first-aid box that unfolds into a medical cross. The motion is all CSS (see globals.css).
export function BoxHero() {
  return (
    <section className="box">
      <div className="box-centre">
        <h1 className="[--d:600ms] text-[min(17vw,11svh)] font-bold leading-[0.9] tracking-[-0.045em] md:text-[min(9vw,17svh)]">
          <Words>Get</Words> <br className="md:hidden" />
          <Words start={1}>well</Words> <br />
          <Words start={2}>here.</Words>
        </h1>
        <p className="glide mt-4 [--d:950ms] max-w-[26rem] leading-snug md:mt-5 md:text-xl">
          Emergency care at any hour, and every clinic under one roof.
        </p>
      </div>
      <Flap side="top" image={care} alt="A doctor giving an older patient an injection" position="50% 22%" sizes="(max-width: 768px) 62vw, 44vw" />
      <Flap side="left" image={newborn} alt="A newborn asleep" position="42% 50%" sizes="(max-width: 768px) 80vw, 45vw" />
      <Flap side="right" image={family} alt="A father carrying his two children" position="48% 50%" sizes="(max-width: 768px) 80vw, 45vw" />
      <div className="flap flap-bottom">
        <div className="flap-face flex flex-col items-stretch justify-center gap-3 bg-white p-4 md:flex-row md:items-center md:p-6">
          <a href={telHref(site.bookingPhone)} className="button bg-green text-white">
            Book a visit
          </a>
          <a href={telHref(site.emergencyPhone)} className="button border-2 border-green">
            Emergency
          </a>
        </div>
        <div aria-hidden className="flap-back" />
      </div>
    </section>
  );
}

function Flap({ side, image, alt, position, sizes }: {
  side: "top" | "left" | "right";
  image: StaticImageData;
  alt: string;
  position: string;
  sizes: string;
}) {
  return (
    <div className={`flap flap-${side}`}>
      <div className="flap-face">
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          preload={side === "top"}
          loading={side === "top" ? undefined : "eager"}
          style={{ objectFit: "cover", objectPosition: position }}
        />
      </div>
      <div aria-hidden className="flap-back">
        {side === "top" && <LogoMark className="h-3/5" />}
      </div>
    </div>
  );
}
