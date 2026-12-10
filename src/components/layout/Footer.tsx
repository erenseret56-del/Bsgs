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
