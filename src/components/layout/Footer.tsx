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
          <p className="mt-6 font-serif text-xl text-beige italic">{site.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
            {site.description}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Explore
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-4">
          <h3 className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Get in touch
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>{contact.address ?? `School address — ${TBA}`}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {contact.phone}
                </a>
              ) : (
                <span>Phone — {TBA}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="hover:text-gold">
                  {contact.email}
                </a>
              ) : (
                <span>Email — {TBA}</span>
              )}
            </li>
          </ul>

          <ul className="mt-7 flex gap-3" aria-label="Social media">
            {socialItems.map(({ label, href, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/15 transition hover:border-gold hover:bg-gold hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                ) : (
                  <span
                    title={`${label} — coming soon`}
                    aria-label={`${label} (coming soon)`}
                    className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/35"
                  >
                    <Icon className="size-4" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <a href="#home" className="hover:text-gold">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
