import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/content";
import { siteUrl } from "@/lib/url";

// Trimmed to the letters and weights the site uses, and sent before anything asks for them.
const anybody = localFont({ src: "./fonts/anybody.woff2", variable: "--font-anybody", weight: "700 900", display: "block", adjustFontFallback: false, declarations: [{ prop: "font-stretch", value: "50% 150%" }] });
const instrument = localFont({ src: "./fonts/instrument-sans.woff2", variable: "--font-instrument", weight: "400 700", display: "swap" });
const kalam = localFont({ src: "./fonts/kalam.woff2", variable: "--font-kalam", weight: "400", display: "swap", preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Shravya Adarapu, growth, creative and technology", template: "%s, Shravya Adarapu" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: site.name, description: site.description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Shravya Adarapu" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#cdb8f8" };

export default function Layout({ children }: { children: ReactNode }) {
  const { email, linkedin, instagram } = site.contact;
  const ld = { "@context": "https://schema.org", "@type": "Person", name: site.name, url: siteUrl, ...(email && { email }), sameAs: [linkedin, instagram && `https://www.instagram.com/${instagram}/`].filter(Boolean), alumniOf: "CVR College of Engineering", knowsAbout: ["Digital growth", "Creative strategy", "Technology", "Content", "Brand communication", "Operations"] };
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${anybody.variable} ${instrument.variable} ${kalam.variable}`} suppressHydrationWarning>
      <body>{/* the opening plays once a visit, not every time she is on this page */}<script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.seen)document.documentElement.dataset.seen=1;sessionStorage.seen=1}catch{}" }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body>
    </html>
  );
}
