"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll and allow Escape to close the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-navy/10 bg-white/95 shadow-[0_6px_24px_-12px_rgb(16_44_84/0.25)] backdrop-blur"
          : "border-b border-transparent bg-beige-light"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-20 items-center justify-between gap-6"
      >
        <a
          href="#home"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Logo size={52} preload />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-lg font-bold text-navy sm:text-xl">
              {site.name}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.3em] text-gold">
              {site.shortName}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative px-3 py-2 text-sm font-medium text-navy/80 transition-colors hover:text-navy"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
          <a href="#admissions" className="btn-gold ml-4">
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full text-navy transition hover:bg-navy/5 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-5rem)] overflow-y-auto border-t border-navy/10 bg-white xl:hidden"
      >
        <ul className="container-page flex flex-col py-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-navy/5 py-4 font-serif text-2xl font-semibold text-navy transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-8">
            <a
              href="#admissions"
              onClick={() => setOpen(false)}
              className="btn-gold w-full py-4"
            >
              Enquire Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
