import { CalendarCheck, ClipboardList, PhoneCall } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "./EnquiryForm";

const steps = [
  { icon: ClipboardList, title: "Share your details", text: "Fill in the short enquiry form." },
  { icon: PhoneCall, title: "We get in touch", text: "Our team will call to answer your questions." },
  { icon: CalendarCheck, title: "Visit & enrol", text: "Plan a visit and begin the admission process." },
];

export function Admissions() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="section-y bg-beige-light">
      <div className="container-page">
        <div className="overflow-hidden rounded-[2.25rem] bg-navy shadow-[0_40px_80px_-40px_rgb(16_44_84/0.6)] lg:grid lg:grid-cols-[1fr_1.1fr]">
          {/* Banner side */}
          <Reveal className="relative p-8 sm:p-12 lg:p-14">
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full border border-gold/20" />
