import Link from "next/link";
import { Phone, MapPin, Clock, Mail, Heart } from "lucide-react";
import { practiceInfo } from "@/data/locations";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Dr. Nguyen" },
  { href: "/services", label: "Dental Services" },
  { href: "/new-patients", label: "New Patients" },
  { href: "/insurance", label: "Insurance & Financing" },
  { href: "/reviews", label: "Patient Reviews" },
  { href: "/contact", label: "Contact Us" },
  { href: "/book", label: "Book Appointment" },
];

const serviceLinks = [
  { href: "/services#preventive", label: "Teeth Cleanings" },
  { href: "/services#preventive", label: "Children's Dentistry" },
  { href: "/services#restorative", label: "Dental Crowns" },
  { href: "/services#restorative", label: "Dental Implants" },
  { href: "/services#cosmetic", label: "Invisalign" },
  { href: "/services#cosmetic", label: "Teeth Whitening" },
  { href: "/services#cosmetic", label: "Porcelain Veneers" },
  { href: "/services#restorative", label: "Dentures" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-6 h-6"
                  aria-hidden="true"
                >
                  <path
                    d="M16 4C10.477 4 6 8.477 6 14c0 3.5 1.5 6.5 4 8.5V26a2 2 0 002 2h8a2 2 0 002-2v-3.5c2.5-2 4-5 4-8.5 0-5.523-4.477-10-10-10z"
                    fill="white"
                    opacity="0.9"
                  />
                  <path
                    d="M13 14c0-1.657 1.343-3 3-3s3 1.343 3 3"
                    stroke="#1E74C4"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <span className="font-bold text-white text-base block leading-tight">
                  Lanham Smiles
                </span>
                <span className="text-primary-300 text-xs">
                  Family Dentistry
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mt-4">
              Providing comfortable, family-friendly dental care to the Lanham
              community. We treat every patient like family — no judgment,
              just great smiles.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-primary-300">
              <Heart className="w-4 h-4 shrink-0" />
              <span className="italic font-medium">
                &ldquo;Your comfort is our priority.&rdquo;
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Visit Us
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <span>
                  {practiceInfo.address}
                  <br />
                  {practiceInfo.city}, {practiceInfo.state} {practiceInfo.zip}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <a
                  href={`tel:${practiceInfo.phoneRaw}`}
                  className="hover:text-primary-300 transition-colors"
                >
                  {practiceInfo.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${practiceInfo.email}`}
                  className="hover:text-primary-300 transition-colors"
                >
                  {practiceInfo.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div>Mon–Fri: 8:00 AM – 5:00 PM</div>
                  <div>Saturday: 9:00 AM – 2:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Lanham Smiles Family Dentistry.
            All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/patient-forms" className="hover:text-gray-200 transition-colors">
              Patient Forms
            </Link>
            <Link href="#" className="hover:text-gray-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-gray-200 transition-colors">
              HIPAA Notice
            </Link>
            <Link href="#" className="hover:text-gray-200 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
