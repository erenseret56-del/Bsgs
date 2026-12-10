import { Mail, MapPin, Phone } from "lucide-react";
import { contact, navLinks, site, socials } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { CurrentYear } from "./CurrentYear";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

const socialItems = [
  { label: "Facebook", href: socials.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: socials.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: socials.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon },
];

const TBA = "To be announced";

export function Footer() {
  return (
    <footer className="bg-navy text-white/75">
      <div className="h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0" aria-hidden />
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <Logo size={72} className="ring-2 ring-gold/40" />
            <div>
              <p className="font-serif text-2xl leading-tight font-bold text-white">
                {site.name}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.3em] text-gold">
                {site.shortName}
              </p>
            </div>
          </div>
