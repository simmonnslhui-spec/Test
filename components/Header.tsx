"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Calendar, ChevronDown } from "lucide-react";
import { practiceInfo } from "@/data/locations";

const navLinks = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    dropdown: [
      { href: "/services#preventive", label: "Preventive Care" },
      { href: "/services#restorative", label: "Restorative" },
      { href: "/services#cosmetic", label: "Cosmetic" },
    ],
  },
  { href: "/about", label: "About Us" },
  { href: "/new-patients", label: "New Patients" },
  { href: "/insurance", label: "Insurance" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top announcement bar */}
      <div className="bg-primary-600 text-white text-center text-sm py-2 px-4">
        <span className="font-medium">Now Accepting New Patients</span>
        <span className="mx-2 opacity-60">·</span>
        <a
          href={`tel:${practiceInfo.phoneRaw}`}
          className="font-semibold underline underline-offset-2 hover:text-primary-100 transition-colors"
        >
          Call {practiceInfo.phone}
        </a>
        <span className="mx-2 opacity-60">·</span>
        <span>Saturday Hours Available</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-sm">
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
            <div className="hidden sm:block">
              <span className="font-bold text-navy text-base leading-tight block">
                Lanham Smiles
              </span>
              <span className="text-xs text-gray-500 leading-tight">
                Family Dentistry
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.dropdown && setOpenDropdown(link.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 font-medium transition-colors text-sm px-3 py-2 rounded-lg hover:bg-primary-50 hover:text-primary-700 ${
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-700"
                  }`}
                >
                  {link.label}
                  {link.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                </Link>
                {link.dropdown && openDropdown === link.href && (
                  <div className="absolute left-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${practiceInfo.phoneRaw}`}
              className="flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary-600 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary-600" />
              {practiceInfo.phone}
            </a>
            <Link href="/book" className="btn-primary text-sm py-2.5 px-5">
              <Calendar className="w-4 h-4" />
              Schedule Appointment
            </Link>
          </div>

          {/* Mobile: click-to-call + menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${practiceInfo.phoneRaw}`}
              className="p-2 rounded-lg bg-primary-50 text-primary-600"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium py-2.5 px-3 rounded-lg transition-colors ${
                  pathname === link.href
                    ? "bg-primary-50 text-primary-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4 mt-3 border-t border-gray-100 space-y-3">
            <Link
              href="/book"
              className="btn-primary justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Calendar className="w-4 h-4" />
              Schedule Appointment
            </Link>
            <a
              href={`tel:${practiceInfo.phoneRaw}`}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-navy border border-gray-200 rounded-xl py-3"
            >
              <Phone className="w-4 h-4 text-primary-600" />
              Call {practiceInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
