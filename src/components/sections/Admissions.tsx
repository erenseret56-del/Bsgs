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
            <div aria-hidden className="pointer-events-none absolute -bottom-12 -left-12 size-72 rounded-full border border-gold/10" />

            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              Admissions
            </p>
            <h2 id="admissions-title" className="mt-4 font-serif text-4xl leading-[1.1] font-semibold text-white sm:text-5xl">
              Give Your Child the <span className="text-gold italic">Right Start.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
              Take the first step towards an inspiring educational journey with Bhavan Sashank Global School.
            </p>

            <ol className="relative mt-10 space-y-6">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-gold ring-1 ring-gold/30">
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      <span className="mr-2 text-gold/80">0{i + 1}</span>
                      {title}
                    </p>
                    <p className="mt-0.5 text-sm text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a href="#enquiry-form" className="btn-gold mt-10 lg:hidden">
              Enquire About Admissions
            </a>
          </Reveal>

          {/* Form side */}
          <div className="bg-beige p-3 sm:p-5 lg:p-6">
            <div id="enquiry-form" className="h-full rounded-[1.75rem] bg-white p-7 sm:p-10">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-gold uppercase">
                Enquire About Admissions
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-navy">Admission Enquiry Form</h3>
              <p className="mt-2 mb-8 text-sm text-ink/60">
                Share a few details and our team will reach out to you.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
