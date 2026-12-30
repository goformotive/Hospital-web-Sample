import { BookingSlip } from "@/components/booking-slip";
import { ChatButton } from "@/components/chat-button";
import { DoctorCards } from "@/components/doctor-cards";
import { GoogleReviews } from "@/components/google-reviews";
import { Lift } from "@/components/lift";
import { PillPack } from "@/components/pill-pack";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { ServiceList } from "@/components/service-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Words } from "@/components/words";
import { SunriseHero } from "@/components/sunrise-hero";
import { Wristband } from "@/components/wristband";

const headingClass = "text-[clamp(1.9rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.03em]";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <SunriseHero />

        <div className="relative">
          <section id="departments" className="bg-green py-16 text-white lg:py-14">
            <div className="page">
              <h2 className="sr-only">Departments</h2>
              <Lift />
            </div>
          </section>

          <section id="doctors" className="overflow-x-clip bg-white pt-14 lg:pt-16">
            <div className="page pb-10 lg:pb-16">
              <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-10">
                <h2 className={headingClass}><Words>Our Doctors</Words></h2>
                <p className="glide text-lg [--d:350ms]">Turn a card over for clinic times.</p>
              </div>
              <DoctorCards />
            </div>
          </section>

          <section id="reviews" className="overflow-clip bg-green py-16 text-white lg:py-20">
            <GoogleReviews headingClass={headingClass} />
          </section>

          <section id="services" className="overflow-x-clip bg-pink py-14 lg:py-20">
            <ServiceList headingClass={headingClass} />
          </section>

          <section id="questions" className="overflow-clip bg-green py-16 text-white lg:py-24">
            <div className="page">
              <h2 data-reveal className={`${headingClass} mb-10 lg:mb-14`}>
                <Words>Good to know</Words>
              </h2>
              <PillPack />
            </div>
          </section>

          <section id="book" className="overflow-clip bg-pink py-14 lg:py-16">
            <div className="page">
              <h2 data-reveal className={`${headingClass} mb-8 lg:mb-10`}>
                <Words>Book a visit</Words>
              </h2>
              <BookingSlip />
            </div>
          </section>

          <section id="contact" className="overflow-x-clip bg-white py-16 lg:py-24">
            <h2 data-reveal className={`page mb-10 ${headingClass}`}>
              <Words>Keep this with you</Words>
            </h2>
            <Wristband />
          </section>

          <ChatButton />
        </div>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
