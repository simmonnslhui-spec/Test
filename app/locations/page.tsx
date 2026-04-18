import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Calendar,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { locations } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Our Locations",
  description:
    "Visit Nguyen Dental Group at three convenient Maryland locations — Lanham, Clinton, and Oxen Hill. Find hours, directions, and contact information.",
};

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function LocationsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-navy to-navy-light text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Find Us
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Three Convenient{" "}
              <span className="text-primary-300">Maryland Locations</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We&apos;re right where you need us — serving families across
              Prince George&apos;s County from our Lanham, Clinton, and Oxen
              Hill offices.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {locations.map((loc, i) => (
              <AnimateOnScroll key={loc.id} delay={i * 0.1}>
                <div
                  className={`bg-white rounded-3xl border shadow-sm overflow-hidden ${
                    loc.comingSoon ? "border-amber-200" : "border-gray-100"
                  }`}
                >
                  {loc.comingSoon && (
                    <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center gap-3">
                      <span className="inline-flex items-center gap-2 bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        Coming Soon
                      </span>
                      <span className="text-amber-800 text-sm font-medium">
                        This location is opening in 2025. Join our waitlist to
                        be notified.
                      </span>
                    </div>
                  )}
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Map placeholder */}
                    <div
                      className={`h-64 lg:h-auto min-h-64 flex items-center justify-center relative overflow-hidden ${
                        loc.comingSoon
                          ? "bg-gradient-to-br from-amber-50 to-amber-100"
                          : "bg-gradient-to-br from-primary-50 to-primary-100"
                      }`}
                    >
                      <div className="text-center">
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 ${
                            loc.comingSoon
                              ? "bg-amber-500/20"
                              : "bg-primary-600/20"
                          }`}
                        >
                          <MapPin
                            className={`w-8 h-8 ${
                              loc.comingSoon
                                ? "text-amber-600"
                                : "text-primary-600"
                            }`}
                          />
                        </div>
                        <p
                          className={`font-bold text-xl mb-1 ${
                            loc.comingSoon ? "text-amber-900" : "text-navy"
                          }`}
                        >
                          {loc.name}
                        </p>
                        <p
                          className={`text-sm ${
                            loc.comingSoon
                              ? "text-amber-700"
                              : "text-primary-700"
                          }`}
                        >
                          {loc.city}, {loc.state} {loc.zip}
                        </p>
                        {!loc.comingSoon && (
                          <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(
                              `${loc.address}, ${loc.city}, ${loc.state} ${loc.zip}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 bg-white px-4 py-2 rounded-full shadow-sm transition-colors"
                          >
                            <MapPin className="w-4 h-4" />
                            Get Directions
                          </a>
                        )}
                      </div>
                      {/* Decorative grid pattern */}
                      <div className="absolute inset-0 opacity-5">
                        <div
                          className="w-full h-full"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(0deg, #000 0, #000 1px, transparent 0, transparent 50%), repeating-linear-gradient(90deg, #000 0, #000 1px, transparent 0, transparent 50%)",
                            backgroundSize: "40px 40px",
                          }}
                        />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-8 lg:p-10">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h2 className="text-2xl font-bold text-navy mb-1">
                            {loc.name} Office
                          </h2>
                          <p className="text-gray-600 text-sm">
                            {loc.address}, {loc.city}, {loc.state} {loc.zip}
                          </p>
                        </div>
                        {!loc.comingSoon && (
                          <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-200">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Open Now
                          </span>
                        )}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6 mb-8">
                        {/* Contact */}
                        <div>
                          <h3 className="font-semibold text-navy text-sm uppercase tracking-wide mb-3">
                            Contact
                          </h3>
                          <ul className="space-y-3">
                            {!loc.comingSoon && (
                              <li className="flex items-center gap-3 text-sm">
                                <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                                  <Phone className="w-4 h-4 text-primary-600" />
                                </div>
                                <a
                                  href={`tel:${loc.phone.replace(/[^0-9]/g, "")}`}
                                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                >
                                  {loc.phone}
                                </a>
                              </li>
                            )}
                            <li className="flex items-center gap-3 text-sm">
                              <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                                <Mail className="w-4 h-4 text-primary-600" />
                              </div>
                              <a
                                href={`mailto:${loc.email}`}
                                className="text-gray-700 hover:text-primary-600 transition-colors"
                              >
                                {loc.email}
                              </a>
                            </li>
                          </ul>
                        </div>

                        {/* Hours */}
                        <div>
                          <h3 className="font-semibold text-navy text-sm uppercase tracking-wide mb-3">
                            Office Hours
                          </h3>
                          <ul className="space-y-1.5">
                            {days.map((day) => (
                              <li
                                key={day}
                                className="flex justify-between text-xs"
                              >
                                <span className="text-gray-500 w-20">
                                  {day.slice(0, 3)}
                                </span>
                                <span
                                  className={`font-medium ${
                                    loc.hours[day] === "Closed" ||
                                    loc.hours[day] === "Coming Soon"
                                      ? "text-gray-400"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {loc.hours[day]}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {loc.comingSoon ? (
                        <div className="space-y-3">
                          <p className="text-gray-600 text-sm">
                            Our Oxen Hill location is opening soon. To be added
                            to our waitlist and receive early access to
                            scheduling, contact our Lanham office.
                          </p>
                          <a
                            href="tel:3014590914"
                            className="btn-outline text-sm py-2.5"
                          >
                            <Phone className="w-4 h-4" />
                            Call Lanham: (301) 459-0914
                          </a>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Link
                            href="/book"
                            className="btn-primary text-sm py-3"
                          >
                            <Calendar className="w-4 h-4" />
                            Book at {loc.name}
                          </Link>
                          <a
                            href={`tel:${loc.phone.replace(/[^0-9]/g, "")}`}
                            className="btn-outline text-sm py-3"
                          >
                            <Phone className="w-4 h-4" />
                            Call Us
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Visit?
            </h2>
            <p className="text-primary-100 mb-8">
              Book an appointment at the location most convenient for you. New
              patients are always welcome.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-white text-primary-700 hover:bg-primary-50 font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <Link
                href="/resources"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <ChevronRight className="w-5 h-5" />
                New Patient Resources
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
