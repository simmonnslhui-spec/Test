import Link from "next/link";
import { Phone, MapPin, Clock, Mail, Heart } from "lucide-react";
import { locations } from "@/data/locations";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/book", label: "Book Appointment" },
  { href: "/resources", label: "Patient Resources" },
];

const serviceLinks = [
  { href: "/services#preventive", label: "Preventive Care" },
  { href: "/services#restorative", label: "Restorative Dentistry" },
  { href: "/services#cosmetic", label: "Cosmetic Dentistry" },
  { href: "/book", label: "Emergency Dental" },
  { href: "/services", label: "Invisalign" },
  { href: "/services", label: "Teeth Whitening" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-base">N</span>
              </div>
              <div>
                <span className="font-bold text-white text-base block leading-tight">
                  Nguyen Dental Group
                </span>
                <span className="text-primary-300 text-xs">
                  Maryland&apos;s Premier Family Dental
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mt-4">
              Three convenient Maryland locations serving families across Prince
              George&apos;s County. Accepting most PPO insurance plans and
              welcoming new patients.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-primary-300">
              <Heart className="w-4 h-4" />
              <span className="italic font-medium">
                &ldquo;Nguyen means Win — and so does your smile.&rdquo;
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
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-semibold text-white mb-4 mt-8 text-sm uppercase tracking-wide">
              Services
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

          {/* Locations - show first two */}
          {locations.slice(0, 2).map((loc) => (
            <div key={loc.id}>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
                {loc.name} Office
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                  <span>
                    {loc.address}
                    <br />
                    {loc.city}, {loc.state} {loc.zip}
                  </span>
                </li>
                {!loc.comingSoon && (
                  <li className="flex gap-3">
                    <Phone className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                    <a
                      href={`tel:${loc.phone.replace(/[^0-9]/g, "")}`}
                      className="hover:text-primary-300 transition-colors"
                    >
                      {loc.phone}
                    </a>
                  </li>
                )}
                <li className="flex gap-3">
                  <Mail className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${loc.email}`}
                    className="hover:text-primary-300 transition-colors"
                  >
                    {loc.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div>Mon–Wed: 8 AM – 5 PM</div>
                    <div>Thu: 8 AM – 7 PM</div>
                    <div>Fri: 8 AM – 4 PM</div>
                    <div>Sat: 9 AM – 2 PM</div>
                    <div>Sun: Closed</div>
                  </div>
                </li>
              </ul>
            </div>
          ))}
        </div>

        {/* Oxen Hill coming soon bar */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-white/5 rounded-xl px-5 py-4">
            <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full">
              Coming Soon
            </span>
            <div className="text-sm text-gray-300">
              <span className="font-semibold text-white">
                Oxen Hill Office:
              </span>{" "}
              6196 Oxon Hill Rd, Oxen Hill MD 20745 — Opening in 2025. Call{" "}
              <a
                href="tel:3014590914"
                className="text-primary-300 hover:underline"
              >
                (301) 459-0914
              </a>{" "}
              to be added to our waitlist.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Nguyen Dental Group. All rights
            reserved.
          </p>
          <div className="flex gap-5">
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
