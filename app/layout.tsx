import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LocationProvider } from "@/context/LocationContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nguyen Dental Group | Maryland's Premier Family Dental",
    template: "%s | Nguyen Dental Group",
  },
  description:
    "Nguyen Dental Group offers comprehensive dental care across three convenient Maryland locations — Lanham, Clinton, and Oxen Hill. Accepting most PPO insurance. Book today.",
  keywords: [
    "dentist Maryland",
    "dental Lanham MD",
    "dental Clinton MD",
    "family dentistry",
    "dental implants Maryland",
    "Invisalign Maryland",
    "teeth whitening Maryland",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-white text-gray-900">
        <LocationProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LocationProvider>
      </body>
    </html>
  );
}
