import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} (${site.shortName}) | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    site.name,
    site.shortName,
    "school",
    "admissions",
    "primary school",
    "secondary school",
  ],
  applicationName: site.name,
  icons: { icon: site.logo, apple: site.logo },
  openGraph: {
    type: "website",
    title: site.name,
    description: site.description,
    siteName: site.name,
    images: [{ url: site.logo, alt: `${site.name} logo` }],
  },
  twitter: {
    card: "summary",
    title: site.name,
    description: site.description,
    images: [site.logo],
  },
};

export const viewport: Viewport = {
  themeColor: "#102C54",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
