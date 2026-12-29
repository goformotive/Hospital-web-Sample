import { Badges } from "@/components/badges";
import { BoxHero } from "@/components/box-hero";
import { Lift } from "@/components/lift";
import { PillPack } from "@/components/pill-pack";
import { PulseLine } from "@/components/pulse-line";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Words } from "@/components/words";
import { Wristband } from "@/components/wristband";

const headingClass = "text-[clamp(1.9rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.03em]";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <BoxHero />

        <section id="departments" className="bg-green py-16 text-white lg:py-14">
          <div className="page">
            <h2 className="sr-only">Departments</h2>
            <Lift />
          </div>
        </section>

        <section id="doctors" className="overflow-x-clip bg-white pt-14 lg:pt-16">
          <div className="page pb-10 lg:pb-16">
            <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-10">
              <h2 className={headingClass}><Words>Who you will meet</Words></h2>
              <p className="glide text-lg [--d:350ms]">Turn a badge over for clinic times.</p>
            </div>
            <Badges />
          </div>
        </section>

        <section id="services" className="overflow-x-clip bg-pink py-14 lg:py-12">
          <PulseLine headingClass={headingClass} />
        </section>

        <section id="questions" className="overflow-clip bg-green py-16 text-white lg:py-24">
          <div className="page">
            <h2 data-reveal className={`${headingClass} mb-10 lg:mb-14`}>
              <Words>Good to know</Words>
            </h2>
            <PillPack />
          </div>
        </section>

        <section id="contact" className="overflow-x-clip bg-white py-16 lg:py-24">
          <h2 data-reveal className={`page mb-10 ${headingClass}`}>
            <Words>Keep this with you</Words>
          </h2>
          <Wristband />
        </section>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
