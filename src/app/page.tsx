import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Academics } from "@/components/sections/Academics";
import { Facilities } from "@/components/sections/Facilities";
import { Admissions } from "@/components/sections/Admissions";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Introduction />
        <WhyChoose />
        <Academics />
        <Facilities />
        <Admissions />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
