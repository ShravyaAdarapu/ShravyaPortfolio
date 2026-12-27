import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource/kalam/latin-400.css";
import "./globals.css";
import { site } from "@/lib/content";
import { siteUrl } from "@/lib/url";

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
    <html lang="en" data-scroll-behavior="smooth">
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body>
    </html>
  );
}
