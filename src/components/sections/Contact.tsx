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
