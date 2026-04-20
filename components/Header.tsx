"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocation } from "@/context/LocationContext";
import { Phone, Menu, X, MapPin, ChevronDown } from "lucide-react";
import { locations } from "@/data/locations";

export default function Header() {
  const { selectedLocation, setSelectedLocation } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/locations", label: "Locations" },
    { href: "/about", label: "About" },
    { href: "/resources", label: "Patient Resources" },
  ];

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !isMenuOpen;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-white shadow-sm border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="Nguyen Dental Group — Home"
          >
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-base leading-none">N</span>
            </div>
            <div className="hidden sm:block">
              <span
                className={`font-bold text-base leading-tight block transition-colors ${
                  transparent ? "text-white" : "text-navy"
                }`}
              >
                Nguyen Dental Group
              </span>
              <span
                className={`text-xs leading-tight transition-colors ${
                  transparent ? "text-primary-200" : "text-gray-500"
                }`}
              >
                Nguyen means Win — and so does your smile
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors text-sm ${
                  pathname === link.href
                    ? "text-primary-500"
                    : transparent
                    ? "text-white/90 hover:text-white"
                    : "text-gray-700 hover:text-primary-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Phone + Location + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Location selector dropdown */}
            <div className="relative">
              <button
                onClick={() =>
                  setIsLocationDropdownOpen(!isLocationDropdownOpen)
                }
                aria-expanded={isLocationDropdownOpen}
                aria-haspopup="listbox"
                aria-label="Select office location"
                className={`flex items-center gap-1.5 text-sm transition-colors ${
                  transparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-600 hover:text-primary-600"
                }`}
              >
                <MapPin className="w-4 h-4 text-primary-400" aria-hidden="true" />
                <span className="font-medium">{selectedLocation.name}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {isLocationDropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Office locations"
                  className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50"
                >
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      role="option"
                      aria-selected={selectedLocation.id === loc.id}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedLocation.id === loc.id
                          ? "bg-primary-50 text-primary-700 font-semibold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {loc.name}
                      {loc.comingSoon && (
                        <span className="ml-2 text-xs text-amber-600 font-medium">
                          Soon
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!selectedLocation.comingSoon && (
              <a
                href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, "")}`}
                aria-label={`Call ${selectedLocation.name} office: ${selectedLocation.phone}`}
                className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                  transparent
                    ? "text-white hover:text-primary-300"
                    : "text-navy hover:text-primary-600"
                }`}
              >
                <Phone className="w-4 h-4 text-primary-400" aria-hidden="true" />
                {selectedLocation.phone}
              </a>
            )}

            <Link
              href="/book"
              className="btn-primary text-sm py-2.5 px-5"
              aria-label="Book an appointment"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              transparent
                ? "text-white hover:bg-white/10"
                : "hover:bg-gray-100 text-gray-700"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-gray-100 bg-white px-4 py-4"
        >
          <nav
            className="flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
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
            <div className="text-sm text-gray-500 font-medium px-3">
              Select Location:
            </div>
            <div className="flex gap-2 flex-wrap px-3">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  aria-pressed={selectedLocation.id === loc.id}
                  className={`text-sm px-3 py-1.5 rounded-full border font-medium transition-colors ${
                    selectedLocation.id === loc.id
                      ? "bg-primary-600 text-white border-primary-600"
                      : "border-gray-200 text-gray-600 hover:border-primary-400"
                  }`}
                >
                  {loc.name}
                </button>
              ))}
            </div>
            {!selectedLocation.comingSoon && (
              <a
                href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, "")}`}
                className="flex items-center gap-2 text-sm font-semibold text-navy px-3"
                aria-label={`Call ${selectedLocation.name} office`}
              >
                <Phone className="w-4 h-4 text-primary-600" aria-hidden="true" />
                {selectedLocation.phone}
              </a>
            )}
            <Link
              href="/book"
              className="btn-primary justify-center text-sm py-3 px-6"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Book an appointment"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
