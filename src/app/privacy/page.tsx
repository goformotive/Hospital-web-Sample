import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Words } from "@/components/words";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} uses the details you give us.`,
};

// The answers about this website describe how it is built today. Update them if you add analytics, cookies
// or a database. PLACEHOLDERS: the hospital must confirm the answers about its own records, and should have
// the whole page checked by a lawyer.
const answers = [
  {
    question: "What do we ask for?",
    answer: "To book a visit: your name, phone number, the service or doctor you want, and a day and time.",
  },
  {
    question: "Where does it go?",
    answer:
      "The form writes a WhatsApp message for you. Nothing reaches us until you press send there. This website does not save what you type. WhatsApp handles the message under its own privacy policy.",
  },
  {
    question: "What do we use it for?",
    answer: "Only to arrange your visit and call you about it. We do not sell your details or use them for advertising.",
  },
  {
    question: "Who sees it?",
    answer: "Our booking staff and the team treating you. We share it with others only if you agree or the law requires it.",
  },
  {
    question: "Does this website track you?",
    answer: "No. It sets no cookies and uses no advertising or visitor tracking. Links to WhatsApp and Google Maps open their own sites.",
  },
  {
    question: "Can you change your mind?",
    answer: "Yes. Ask us to show, correct or delete your booking details at any time. Medical records may have to be kept for as long as the law says.",
  },
];

export default function Privacy() {
  return (
    <div id="top">
      <SiteHeader />
      <main className="bg-pink py-14 lg:py-20">
        <div className="page">
          <h1 data-reveal className="mb-10 text-[clamp(2.25rem,8vw,6rem)] font-bold leading-none tracking-[-0.03em] lg:mb-16">
            <Words>Your details stay private</Words>
          </h1>
          <dl className="grid gap-x-16 gap-y-9 md:grid-cols-2 lg:gap-y-14">
            {answers.map(({ question, answer }) => (
              <div key={question} data-reveal className="border-t-3 border-green pt-4">
                <dt className="text-2xl font-bold leading-tight">
                  <Words>{question}</Words>
                </dt>
                <dd className="glide mt-2 max-w-[52ch] text-lg leading-relaxed [--d:150ms]">{answer}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap gap-3 lg:mt-16">
            <a href={`mailto:${site.email}?subject=My%20details`} className="button bg-green text-white">
              Email us
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
