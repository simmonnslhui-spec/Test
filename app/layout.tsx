import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DentalChat from "@/components/DentalChat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lanham Smiles Family Dentistry | Dentist in Lanham, MD",
    template: "%s | Lanham Smiles Family Dentistry",
  },
  description:
    "Lanham Smiles Family Dentistry offers comfortable, non-judgmental dental care in Lanham, MD. Dr. Thao-Trang Nguyen, DMD — accepting new patients. Call (301) 459-0914.",
  keywords: [
    "dentist Lanham MD",
    "family dentist Lanham Maryland",
    "dental implants Lanham MD",
    "Invisalign Lanham MD",
    "teeth whitening Lanham",
    "children dentist Lanham",
    "affordable dentist Prince George's County",
    "dental crowns Lanham",
    "Dr Nguyen dentist Lanham",
  ],
  metadataBase: new URL("https://www.lanhamsmiles.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Lanham Smiles Family Dentistry",
    title: "Lanham Smiles Family Dentistry | Dentist in Lanham, MD",
    description:
      "Comfortable, family-friendly dental care in Lanham, MD. Preventive, restorative & cosmetic dentistry. Accepting new patients.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Lanham Smiles Family Dentistry",
  url: "https://www.lanhamsmiles.com",
  telephone: "+13014590914",
  email: "info@lanhamsmiles.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9500 Annapolis Road, Suite C6",
    addressLocality: "Lanham",
    addressRegion: "MD",
    postalCode: "20706",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.9668,
    longitude: -76.8619,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "08:00",
      closes: "16:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  priceRange: "$$",
  medicalSpecialty: "Dentistry",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "200",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-gray-900">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <DentalChat />
      </body>
    </html>
  );
}
