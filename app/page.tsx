"use client";

import Link from "next/link";
import {
  Phone,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
  CheckCircle2,
  Star,
  ChevronRight,
  Clock,
  CreditCard,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "@/context/LocationContext";
import { locations } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const insurers = [
  "MetLife",
  "Delta Dental",
  "United Healthcare",
  "Blue Cross Blue Shield",
  "CareCredit",
  "Aetna",
  "Cigna",
];

const homeServices = [
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description:
      "Keep your smile healthy with routine cleanings, exams, and digital X-rays. Prevention is always better — and far less costly — than treatment.",
    href: "/services#preventive",
    color: "bg-teal-50 text-primary-600",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with whitening, veneers, Invisalign, and bonding. Look great and feel confident every time you smile.",
    href: "/services#cosmetic",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Wrench,
    title: "Restorative Dentistry",
    description:
      "Repair and rebuild with fillings, crowns, implants, and dentures. We restore both function and beauty to damaged smiles.",
    href: "/services#restorative",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Zap,
    title: "Emergency Dental",
    description:
      "Dental emergencies don't wait — neither do we. Same-day appointments for pain, broken teeth, or lost restorations.",
    href: "/book",
    color: "bg-red-50 text-red-600",
  },
];

const trustPillars = [
  {
    icon: MapPin,
    stat: "3",
    label: "Convenient Locations",
    description: "Lanham, Clinton & Oxen Hill — right where you live and work.",
  },
  {
    icon: Zap,
    stat: "Same-Day",
    label: "Emergency Care",
    description: "We keep slots open daily for urgent dental needs.",
  },
  {
    icon: CreditCard,
    stat: "PPO",
    label: "Insurance Accepted",
    description: "Most major PPO plans accepted at all locations.",
  },
  {
    icon: Calendar,
    stat: "24/7",
    label: "Online Booking",
    description: "Schedule your appointment anytime, from any device.",
  },
];

const reviews = [
  {
    name: "Angela M.",
    location: "Lanham",
    rating: 5,
    date: "March 2025",
    text: "Dr. Nguyen is absolutely amazing. I've had dental anxiety my whole life and she made me feel so comfortable. The entire staff is warm and professional. I actually look forward to my appointments now!",
  },
  {
    name: "Marcus T.",
    location: "Clinton",
    rating: 5,
    date: "February 2025",
    text: "Best dental experience I've had in Prince George's County. They got me in same-day for a broken crown and had it replaced within the week. The front desk staff was so helpful with my insurance too.",
  },
  {
    name: "Keisha W.",
    location: "Lanham",
    rating: 5,
    date: "January 2025",
    text: "I brought my whole family here after a friend's recommendation and none of us have looked back. My kids actually ask when their next dentist appointment is! Clean office, modern equipment, and genuinely caring staff.",
  },
  {
    name: "David R.",
    location: "Clinton",
    rating: 5,
    date: "March 2025",
    text: "Had Invisalign done here and the results are incredible. Dr. Nguyen walked me through every step and the treatment finished ahead of schedule. My smile has completely transformed.",
  },
  {
    name: "Priya S.",
    location: "Lanham",
    rating: 5,
    date: "February 2025",
    text: "Nguyen Dental Group restored my confidence. After years of avoiding the dentist, I came in for a cleaning and ended up getting veneers. Worth every penny — they look completely natural and I can't stop smiling.",
  },
];

export default function HomePage() {
  const { selectedLocation, setSelectedLocation } = useLocation();

  return (
    <div className="overflow-x-hidden">
      {/* Location Selector Bar */}
      <div className="bg-navy py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <span className="text-gray-300 text-sm font-medium shrink-0">
            Select your location:
          </span>
          <div className="flex gap-2 flex-wrap justify-center">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  selectedLocation.id === loc.id
                    ? "bg-primary-600 border-primary-600 text-white shadow-sm"
                    : "border-white/20 text-gray-300 hover:border-primary-400 hover:text-white"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {loc.name}
                {loc.comingSoon && (
                  <span className="text-xs bg-amber-500/30 text-amber-300 px-1.5 py-0.5 rounded-full font-medium">
                    Soon
                  </span>
                )}
              </button>
            ))}
          </div>
          {!selectedLocation.comingSoon && (
            <a
              href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-2 text-primary-300 hover:text-primary-200 text-sm font-semibold transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              {selectedLocation.phone}
            </a>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy via-navy-light to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-600 to-transparent" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium text-primary-200 mb-6">
                <Star className="w-4 h-4 fill-primary-300 text-primary-300" />
                Rated 4.9/5 · Over 500 Five-Star Reviews
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Maryland&apos;s Premier{" "}
                <span className="text-primary-300">Family Dental</span> Group
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
                Under the expert care of{" "}
                <span className="text-white font-semibold">Dr. Nguyen</span>,
                our three Maryland locations deliver exceptional dental care for
                the whole family — from first cleanings to full-smile
                transformations. Because{" "}
                <span className="text-primary-300 font-semibold italic">
                  Nguyen means Win
                </span>
                , and so does your smile.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/book" className="btn-primary text-base py-4 px-8">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Link>
                {!selectedLocation.comingSoon ? (
                  <a
                    href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, "")}`}
                    className="btn-outline border-white/40 text-white hover:bg-white hover:text-navy text-base py-4 px-8"
                  >
                    <Phone className="w-5 h-5" />
                    Call {selectedLocation.name}: {selectedLocation.phone}
                  </a>
                ) : (
                  <Link
                    href="/locations"
                    className="btn-outline border-white/40 text-white hover:bg-white hover:text-navy text-base py-4 px-8"
                  >
                    <MapPin className="w-5 h-5" />
                    View All Locations
                  </Link>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                {[
                  "New Patients Welcome",
                  "Same-Day Emergency",
                  "Evening & Weekend Hours",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8">
                  <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl h-64 flex items-center justify-center mb-6">
                    <div className="text-center text-white">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl font-bold">N</span>
                      </div>
                      <p className="font-bold text-xl">Dr. Nguyen</p>
                      <p className="text-primary-200 text-sm">
                        DDS · General & Cosmetic Dentistry
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <MapPin className="w-5 h-5 text-primary-300" />
                      <div>
                        <p className="text-white text-sm font-semibold">
                          {selectedLocation.name} Office
                        </p>
                        <p className="text-gray-300 text-xs">
                          {selectedLocation.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <Clock className="w-5 h-5 text-primary-300" />
                      <div>
                        <p className="text-white text-sm font-semibold">
                          Today&apos;s Hours
                        </p>
                        <p className="text-gray-300 text-xs">
                          {selectedLocation.comingSoon
                            ? "Opening Soon"
                            : "Mon–Fri 8 AM – 5 PM · Sat 9 AM – 2 PM"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Insurance Logos Strip */}
      <section className="bg-warm-white border-y border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 font-medium mb-6 uppercase tracking-wide">
            Accepting Most Major Insurance Plans
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {insurers.map((insurer) => (
              <div
                key={insurer}
                className="flex items-center justify-center h-10 px-4 bg-white rounded-lg border border-gray-100 shadow-sm"
              >
                <span className="text-gray-600 font-semibold text-sm whitespace-nowrap">
                  {insurer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">
              Comprehensive Dental Care Under One Roof
            </h2>
            <p className="section-subheading mx-auto">
              From routine cleanings to full smile makeovers — we provide
              everything your family needs at all three of our Maryland
              locations.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServices.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.1}>
                <Link href={service.href} className="group block">
                  <div className="card h-full hover:border-primary-200 group-hover:-translate-y-1 transition-all duration-300">
                    <div
                      className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-navy text-lg mb-2 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-1 text-primary-600 text-sm font-semibold">
                      Learn more
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll className="text-center mt-10">
            <Link href="/services" className="btn-primary">
              View All Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">Why Families Choose Nguyen Dental</h2>
            <p className="section-subheading mx-auto">
              We&apos;ve built our practice around the needs of real Maryland
              families — because you deserve a dental home that truly has your
              back.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map((pillar, i) => (
              <AnimateOnScroll key={pillar.label} delay={i * 0.1}>
                <div className="text-center p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <pillar.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-primary-600 mb-1">
                    {pillar.stat}
                  </div>
                  <h3 className="font-bold text-navy mb-2">{pillar.label}</h3>
                  <p className="text-gray-600 text-sm">{pillar.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">What Our Patients Say</h2>
            <p className="section-subheading mx-auto">
              Don&apos;t just take our word for it — hear from the Maryland
              families we&apos;ve had the privilege of serving.
            </p>
            <div className="flex items-center justify-center gap-2 mt-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-6 h-6 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="text-gray-700 font-semibold ml-2">
                4.9 / 5.0
              </span>
              <span className="text-gray-500 text-sm">· 500+ Reviews</span>
            </div>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <AnimateOnScroll key={review.name} delay={i * 0.08}>
                <div className="card h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                    <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-bold text-sm">
                        {review.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-navy text-sm">
                        {review.name}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        {review.location} Office
                      </div>
                    </div>
                    <div className="ml-auto">
                      <svg
                        className="w-5 h-5 text-gray-300"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12.545 10.239v3.821h5.445c-0.712 2.315-2.647 3.972-5.445 3.972-3.332 0-6.033-2.701-6.033-6.032s2.701-6.032 6.033-6.032c1.498 0 2.866.549 3.921 1.453l2.814-2.814C17.503 2.988 15.139 2 12.545 2 7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Dr. Nguyen */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll direction="left">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl h-96 lg:h-[480px] flex items-center justify-center">
                  <div className="text-center text-white px-8">
                    <div className="w-28 h-28 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-5xl font-bold">N</span>
                    </div>
                    <p className="font-bold text-2xl mb-1">Dr. Nguyen, DDS</p>
                    <p className="text-primary-200">
                      General & Cosmetic Dentistry
                    </p>
                    <div className="mt-6 flex justify-center gap-3 text-sm text-primary-200">
                      <div className="flex items-center gap-1">
                        <Award className="w-4 h-4" />
                        15+ Years Experience
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary-600 rounded-2xl px-5 py-3 shadow-lg">
                  <div className="text-white text-sm font-bold">
                    Accepting New Patients
                  </div>
                  <div className="text-primary-200 text-xs">
                    All 3 locations
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div>
                <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
                  Meet Your Dentist
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                  Dr. Nguyen — Where Excellence Meets Compassion
                </h2>
                <p className="text-gray-300 leading-relaxed mb-5">
                  With over 15 years of experience serving Maryland families,
                  Dr. Nguyen founded the Nguyen Dental Group on a simple belief:
                  every patient deserves world-class dental care delivered with
                  genuine warmth. What started as a single office in Lanham has
                  grown into three thriving locations — each one a testament to
                  the trust our community has placed in us.
                </p>
                <p className="text-gray-300 leading-relaxed mb-8">
                  A graduate of the University of Maryland School of Dentistry,
                  Dr. Nguyen stays at the forefront of modern dental techniques
                  through ongoing continuing education. From a child&apos;s
                  first exam to a complete smile transformation, every patient
                  receives the same meticulous care and personal attention that
                  defines our practice.{" "}
                  <span className="text-primary-300 font-semibold italic">
                    Nguyen means Win
                  </span>{" "}
                  — and we&apos;re here to make sure your smile wins too.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { value: "15+", label: "Years Experience" },
                    { value: "5,000+", label: "Happy Patients" },
                    { value: "3", label: "MD Locations" },
                    { value: "4.9★", label: "Average Rating" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white/10 rounded-xl p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-primary-300">
                        {stat.value}
                      </div>
                      <div className="text-gray-300 text-xs mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/book" className="btn-primary text-base py-4 px-8">
                  <Calendar className="w-5 h-5" />
                  Schedule With Dr. Nguyen
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Love Your Smile?
            </h2>
            <p className="text-primary-100 text-lg mb-8">
              Join thousands of Maryland families who trust Nguyen Dental Group
              for all their dental needs. New patients always welcome.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-white text-primary-700 hover:bg-primary-50 font-semibold px-8 py-4 rounded-lg transition-colors shadow-md inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Your Appointment
              </Link>
              <Link
                href="/locations"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <MapPin className="w-5 h-5" />
                Find Your Location
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
