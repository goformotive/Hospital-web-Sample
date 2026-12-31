import type { StaticImageData } from "next/image";
import child from "@/photos/child.jpg";
import clinic from "@/photos/clinic.jpg";
import doctor1 from "@/photos/doctor-1.webp";
import doctor2 from "@/photos/doctor-2.webp";
import doctor3 from "@/photos/doctor-3.webp";
import doctor4 from "@/photos/doctor-4.webp";
import emergency from "@/photos/emergency.jpg";
import heart from "@/photos/heart.jpg";
import scans from "@/photos/scans.jpg";
import surgeon from "@/photos/surgeon.jpg";

// PLACEHOLDERS: replace every value here with the hospital's real details.
export const site = {
  name: "Chikitsa Hospital",
  description:
    "Emergency care day and night, outpatient clinics, surgery, scans and care for mothers and children.",
  whatsApp: "+91 00000 00001", // Opens the chat and receives bookings; never shown on the page. Include the country code.
  email: "hello@example.com",
  address: ["24 Shanti Marg", "Gomti Nagar", "Lucknow 226010"],
  clinicHours: ["Mon to Sat", "09:00 to 18:00"],
  visiting: ["Every day", "16:00 to 20:00"],
};

export const navLinks = [
  { href: "/#departments", label: "Departments" },
  { href: "/#doctors", label: "Doctors" },
  { href: "/#services", label: "Services" },
  { href: "/#questions", label: "Questions" },
  { href: "/#contact", label: "Contact" },
];

export const bookHref = "/#book";

export const chatHref = `https://wa.me/${site.whatsApp.replace(/\D/g, "")}`;

export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.join(", "),
)}`;

type Photo = { image: StaticImageData; position?: string };

// Ground floor first.
export const floors: (Photo & { level: string; name: string; text: string })[] = [
  { level: "G", name: "Emergency", text: "Walk in at any hour.", image: emergency, position: "50% 72%" },
  { level: "1", name: "Clinics", text: "Check-ups and specialist appointments.", image: clinic, position: "50% 45%" },
  { level: "2", name: "Heart care", text: "Heart tests, treatment and follow-up.", image: heart, position: "50% 60%" },
  { level: "3", name: "Surgery", text: "Planned and urgent operations.", image: surgeon, position: "50% 35%" },
  { level: "4", name: "Scans", text: "X-ray, CT, MRI and ultrasound.", image: scans, position: "50% 50%" },
  { level: "5", name: "Mother and child", text: "Maternity and children's care.", image: child, position: "50% 38%" },
];

// PLACEHOLDERS: the portraits are stock photos; the names and details are made up.
// Replace them with real staff before launch. Portraits have transparent backgrounds.
export const doctors = [
  { name: "Dr Rohit Srivastava", role: "Heart care", floor: "2", days: "Mon to Thu", hours: "10:00 to 14:00", languages: "English, Hindi", degrees: "MBBS, MD, DM", years: 18, image: doctor1 },
  { name: "Dr Lakshmi Raman", role: "Mother and child", floor: "5", days: "Mon to Sat", hours: "09:00 to 13:00", languages: "English, Tamil", degrees: "MBBS, MS", years: 12, image: doctor2 },
  { name: "Dr Nikhil Awasthi", role: "Emergency", floor: "G", days: "Tue to Sat", hours: "14:00 to 22:00", languages: "English, Hindi", degrees: "MBBS, MD", years: 9, image: doctor3 },
  { name: "Dr Ananya Sen", role: "Surgery", floor: "3", days: "Wed to Fri", hours: "11:00 to 16:00", languages: "English, Bengali", degrees: "MBBS, MS, MCh", years: 15, image: doctor4 },
];

// PLACEHOLDERS: these reviews and the rating are made up. Before launch, copy the real ones from the
// hospital's Google page, put that page's link in googleHref, then set reviewsNote to "".
export const reviewsNote = "Sample reviews";
export const googleRating = { score: 4.8, count: 126 };
export const googleHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  [site.name, ...site.address].join(", "),
)}`;
export const reviews = [
  { name: "Ramesh K.", when: "2 weeks ago", score: 5, text: "The doctor drew my heart on paper and explained everything. I went home without fear." },
  { name: "Sunita V.", when: "a month ago", score: 5, text: "My son was scared of the X-ray. He left laughing." },
  { name: "Imran A.", when: "a month ago", score: 5, text: "Seen in ten minutes, at two in the morning." },
  { name: "Pooja S.", when: "2 months ago", score: 4, text: "Very good doctors and a clean ward. Parking was full when we came." },
  { name: "Harpreet G.", when: "3 months ago", score: 5, text: "They called every day until my father was walking again." },
  { name: "Neha T.", when: "4 months ago", score: 5, text: "Our daughter was born here. The nurses were with us all night." },
];

// PLACEHOLDERS: check every answer against the hospital's real policy.
export const questions = [
  { question: "Do I need an appointment?", answer: "For clinics, yes. For emergencies, walk in." },
  { question: "What should I bring?", answer: "Photo ID, past reports and your medicines." },
  { question: "When can family visit?", answer: "Every day, 16:00 to 20:00." },
  { question: "Can someone stay with me?", answer: "One person can stay overnight." },
  { question: "How do I get my results?", answer: "Your doctor will call you, or collect them here." },
  { question: "Is there parking?", answer: "Yes, beside the main entrance." },
];
