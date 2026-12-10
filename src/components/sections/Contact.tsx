import { Clock, Mail, MapPin, Map as MapIcon, Phone, type LucideIcon } from "lucide-react";
import { contact, site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Row = { icon: LucideIcon; label: string; value: string | null; href?: string };

export function Contact() {
  const rows: Row[] = [
    { icon: MapPin, label: "School Address", value: contact.address },
    {
      icon: Phone,
      label: "Phone Number",
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined,
    },
    {
      icon: Mail,
      label: "Email Address",
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : undefined,
    },
    { icon: Clock, label: "Office Hours", value: contact.officeHours },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-beige-light">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="We'd Love to Hear From You"
          intro="Reach out with any questions about our school, admissions or visits."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal as="address" className="not-italic">
            <ul className="grid gap-4">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li
                  key={label}
                  className="flex items-start gap-5 rounded-2xl border border-navy/8 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
                      {label}
                    </p>
                    {value ? (
                      href ? (
                        <a href={href} className="mt-1 block font-medium text-navy hover:text-gold-dark">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 font-medium text-navy">{value}</p>
                      )
                    ) : (
                      <p className="mt-1 font-medium text-navy/45 italic">To be announced</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="min-h-[22rem] overflow-hidden rounded-3xl border border-navy/10 bg-white">
            {contact.mapEmbedUrl ? (
              <iframe
                src={contact.mapEmbedUrl}
                title={`Map showing the location of ${site.name}`}
                className="h-full min-h-[22rem] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div
                role="img"
                aria-label="Map placeholder: location map coming soon"
                className="placeholder-pattern flex h-full min-h-[22rem] flex-col items-center justify-center gap-3 p-8 text-center"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-white text-gold shadow-sm">
                  <MapIcon className="size-6" strokeWidth={1.6} aria-hidden />
                </span>
                <p className="font-serif text-2xl font-semibold text-navy">Location Map</p>
                <p className="max-w-xs text-sm text-ink/55">
                  A Google Maps view of our campus will appear here once the address is confirmed.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
