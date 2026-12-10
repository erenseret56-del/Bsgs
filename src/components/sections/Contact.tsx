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
