import type { StaticImageData } from "next/image";
import child from "@/photos/child.jpg";
import clinic from "@/photos/clinic.jpg";
import doctor1 from "@/photos/doctor-1.webp";
import doctor2 from "@/photos/doctor-2.webp";
import doctor3 from "@/photos/doctor-3.webp";
import doctor4 from "@/photos/doctor-4.webp";
import heart from "@/photos/heart.jpg";
import reception from "@/photos/reception.jpg";
import scans from "@/photos/scans.jpg";
import surgeon from "@/photos/surgeon.jpg";

// PLACEHOLDERS: replace every value here with the hospital's real details.
export const site = {
  name: "Sample Hospital",
  description:
    "Emergency care day and night, outpatient clinics, surgery, scans and care for mothers and children.",
  emergencyPhone: "+91 00000 00000",
  bookingPhone: "+91 00000 00001",
  email: "hello@example.com",
  address: ["123 Sample Street", "Your City 000000"],
  visiting: ["Every day", "16:00 to 20:00"],
};

export const navLinks = [
  { href: "/#departments", label: "Departments" },
  { href: "/#doctors", label: "Doctors" },
  { href: "/#services", label: "Services" },
  { href: "/#questions", label: "Questions" },
  { href: "/#contact", label: "Contact" },
];

export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.join(", "),
)}`;

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

type Photo = { image: StaticImageData; position?: string };

// Ground floor first.
export const floors: (Photo & { level: string; name: string; text: string })[] = [
  { level: "G", name: "Emergency", text: "Walk in at any hour.", image: reception },
  { level: "1", name: "Clinics", text: "Check-ups and specialist appointments.", image: clinic, position: "50% 30%" },
  { level: "2", name: "Heart care", text: "Heart tests, treatment and follow-up.", image: heart, position: "50% 60%" },
  { level: "3", name: "Surgery", text: "Planned and urgent operations.", image: surgeon, position: "50% 30%" },
  { level: "4", name: "Scans", text: "X-ray, CT, MRI and ultrasound.", image: scans, position: "50% 30%" },
  { level: "5", name: "Mother and child", text: "Maternity and children's care.", image: child, position: "50% 41%" },
];

// PLACEHOLDERS: the portraits are stock photos and the details are examples.
// Replace them with real staff before launch. Portraits have transparent backgrounds.
export const doctors = [
  { name: "Dr First Name", role: "Heart care", floor: "2", days: "Mon to Thu", hours: "10:00 to 14:00", languages: "English, Hindi", image: doctor1 },
  { name: "Dr Second Name", role: "Mother and child", floor: "5", days: "Mon to Sat", hours: "09:00 to 13:00", languages: "English, Tamil", image: doctor2 },
  { name: "Dr Third Name", role: "Emergency", floor: "G", days: "Tue to Sat", hours: "14:00 to 22:00", languages: "English, Hindi", image: doctor3 },
  { name: "Dr Fourth Name", role: "Surgery", floor: "3", days: "Wed to Fri", hours: "11:00 to 16:00", languages: "English, French", image: doctor4 },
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
