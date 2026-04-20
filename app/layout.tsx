import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LocationProvider } from "@/context/LocationContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmergencyBanner from "@/components/EmergencyBanner";
import MobileBottomBar from "@/components/MobileBottomBar";
import { organizationSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Family Dentist in Lanham, Clinton & Oxen Hill MD | Nguyen Dental Group",
    template: "%s | Nguyen Dental Group",
  },
  description:
    "Nguyen Dental Group offers expert family dental care across three convenient Maryland locations — Lanham, Clinton, and Oxen Hill. Same-day emergencies, most PPO insurance accepted. Book online 24/7.",
  keywords: [
    "dentist Maryland",
    "family dentist Lanham MD",
    "dental Clinton MD",
    "emergency dentist Maryland",
    "dental implants Maryland",
    "Invisalign Maryland",
    "teeth whitening Maryland",
    "Nguyen Dental Group",
    "Prince George County dentist",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nguyendentalgroup.com",
    siteName: "Nguyen Dental Group",
    title: "Family Dentist in Lanham, Clinton & Oxen Hill MD | Nguyen Dental Group",
    description:
      "Expert family dental care across three Maryland locations. Same-day emergencies, most PPO insurance accepted. Book online 24/7.",
    images: [
      {
        url: "https://nguyendentalgroup.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nguyen Dental Group — Maryland Family Dentistry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyen Dental Group | Maryland Family Dentistry",
    description: "Expert dental care in Lanham, Clinton & Oxen Hill, MD.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = organizationSchema();

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="antialiased bg-white text-gray-900">
        <LocationProvider>
          <EmergencyBanner />
          <Header />
          <main className="pb-16 md:pb-0">{children}</main>
          <Footer />
          <MobileBottomBar />
        </LocationProvider>
      </body>
    </html>
  );
}
