"use client";

import Link from "next/link";
import {
  Phone,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
  CheckCircle2,
  Star,
  ChevronRight,
  Clock,
  CreditCard,
  Award,
  Users,
  Heart,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const insurers = [
  "Delta Dental",
  "MetLife",
  "Cigna",
  "Aetna",
  "United Healthcare",
  "Blue Cross Blue Shield",
  "CareCredit",
  "Maryland Healthy Smiles",
];

const trustPillars = [
  {
    icon: Star,
    stat: "4.9★",
    label: "Patient Rating",
    description: "Hundreds of five-star reviews from Lanham families.",
  },
  {
    icon: Users,
    stat: "PPO",
    label: "Insurance Accepted",
    description: "Most major PPO plans welcomed. Financing available.",
  },
  {
    icon: Heart,
    stat: "Family",
    label: "All Ages Welcome",
    description: "From first teeth to lifelong smiles — we care for everyone.",
  },
  {
    icon: Clock,
    stat: "Sat",
    label: "Saturday Hours",
    description: "Saturday appointments available for busy families.",
  },
];

const homeServices = [
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    items: ["Cleanings & Exams", "Children's Dentistry", "X-Rays", "Sealants"],
    href: "/services#preventive",
    color: "bg-blue-50 text-primary-600",
    iconBg: "bg-primary-100",
  },
  {
    icon: Wrench,
    title: "Restorative",
    items: ["Crowns & Bridges", "Dental Implants", "Fillings", "Root Canals"],
    href: "/services#restorative",
    color: "bg-blue-50 text-blue-700",
    iconBg: "bg-blue-100",
  },
  {
    icon: Sparkles,
    title: "Cosmetic",
    items: ["Invisalign", "Teeth Whitening", "Veneers", "Bonding"],
    href: "/services#cosmetic",
    color: "bg-purple-50 text-purple-700",
    iconBg: "bg-purple-100",
  },
];

const reviews = [
  {
    name: "Angela M.",
    rating: 5,
    date: "March 2025",
    text: "Dr. Nguyen is absolutely amazing. I've had dental anxiety my whole life and she made me feel completely at ease. The staff is warm and professional. I actually look forward to my appointments now!",
  },
  {
    name: "Marcus T.",
    rating: 5,
    date: "February 2025",
    text: "Best dental experience I've had in Prince George's County. They got me in same-day for a broken tooth and the process was seamless. The front desk was so helpful navigating my insurance too.",
  },
  {
    name: "Keisha W.",
    rating: 5,
    date: "January 2025",
    text: "I brought my whole family here after a friend's recommendation and none of us have looked back. My kids actually ask when their next dentist appointment is! Modern equipment, zero judgment, genuinely caring.",
  },
  {
    name: "David R.",
    rating: 5,
    date: "March 2025",
    text: "Had Invisalign done here and the results are incredible. Dr. Nguyen explained every step and the treatment finished ahead of schedule. My smile has completely transformed.",
  },
  {
    name: "Priya S.",
    rating: 5,
    date: "December 2024",
    text: "After years of avoiding the dentist, I came in for a cleaning and left with a clear plan and zero shame. The team is non-judgmental and genuinely kind. Already recommended to three friends.",
  },
  {
    name: "Jerome B.",
    rating: 5,
    date: "February 2025",
    text: "Convenient location right on Annapolis Road, easy parking, and a staff that actually remembers your name. Dr. Nguyen takes time to explain everything and never rushes you. Top-tier care.",
  },
];

const newPatientSteps = [
  {
    icon: FileText,
    title: "Complete Your Forms",
    description: "Fill out new patient paperwork online before your visit to save time.",
  },
  {
    icon: ShieldCheck,
    title: "Verify Your Insurance",
    description: "We'll confirm your benefits before your appointment — no surprises.",
  },
  {
    icon: Calendar,
    title: "Come In & Relax",
    description: "Arrive, meet our friendly team, and let us take great care of you.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy via-navy-light to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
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
                Rated 4.9/5 · Lanham&apos;s Trusted Family Dentist
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Comfortable,{" "}
                <span className="text-primary-300">Family-Friendly</span>{" "}
                Dental Care in Lanham, MD
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
                At Lanham Smiles, we believe great dental care should feel welcoming — not
                scary. Under{" "}
                <span className="text-white font-semibold">
                  Dr. Thao-Trang Nguyen, DMD
                </span>
                , our team provides honest, non-judgmental care for every
                member of your family.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/book" className="btn-primary text-base py-4 px-8">
                  <Calendar className="w-5 h-5" />
                  Schedule Appointment
                </Link>
                <a
                  href={`tel:${practiceInfo.phoneRaw}`}
                  className="btn-outline border-white/40 text-white hover:bg-white hover:text-navy text-base py-4 px-8"
                >
                  <Phone className="w-5 h-5" />
                  Call {practiceInfo.phone}
                </a>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                {[
                  "New Patients Welcome",
                  "Non-Judgmental Care",
                  "Saturday Hours",
                  "Most PPO Plans Accepted",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero info card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8">
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 mb-6 text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold">LS</span>
                  </div>
                  <p className="font-bold text-xl">Lanham Smiles</p>
                  <p className="text-primary-200 text-sm mt-1">
                    Dr. Thao-Trang Nguyen, DMD
                  </p>
                  <div className="flex justify-center gap-1 mt-3">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-4 h-4 fill-amber-300 text-amber-300" />
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                    <MapPin className="w-5 h-5 text-primary-300 shrink-0" />
                    <div>
                      <p className="text-white text-sm font-semibold">Our Location</p>
                      <p className="text-gray-300 text-xs">
                        9500 Annapolis Rd, Suite C6 · Lanham, MD 20706
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                    <Clock className="w-5 h-5 text-primary-300 shrink-0" />
                    <div>
                      <p className="text-white text-sm font-semibold">Office Hours</p>
                      <p className="text-gray-300 text-xs">
                        Mon–Fri 8 AM–5 PM · Sat 9 AM–2 PM
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/book"
                    className="btn-primary w-full justify-center mt-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Your Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-warm-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map((pillar, i) => (
              <AnimateOnScroll key={pillar.label} delay={i * 0.08}>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <pillar.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="text-2xl font-bold text-navy">{pillar.stat}</div>
                  <div className="font-semibold text-gray-800 text-sm">{pillar.label}</div>
                  <p className="text-gray-500 text-xs mt-1">{pillar.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Logos Strip */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 font-medium mb-5 uppercase tracking-wide">
            Accepting Most Major Insurance Plans
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {insurers.map((insurer) => (
              <div
                key={insurer}
                className="flex items-center justify-center h-10 px-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="text-gray-600 font-semibold text-sm whitespace-nowrap">
                  {insurer}
                </span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-primary-600 font-medium mt-4">
            Don&apos;t see yours?{" "}
            <Link href="/insurance" className="underline hover:text-primary-700">
              Check our insurance page
            </Link>{" "}
            or call us — we&apos;ll help figure it out.
          </p>
        </div>
      </section>

      {/* Meet Dr. Nguyen */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimateOnScroll direction="left">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl h-96 lg:h-[480px] flex items-center justify-center border border-primary-100">
                  <div className="text-center px-8">
                    <div className="w-28 h-28 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
                      <span className="text-white font-bold text-3xl">TN</span>
                    </div>
                    <p className="font-bold text-navy text-xl mb-1">
                      Dr. Thao-Trang Nguyen, DMD
                    </p>
                    <p className="text-primary-700 text-sm">
                      General &amp; Family Dentistry
                    </p>
                    <div className="mt-4 flex justify-center gap-1">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-white rounded-xl p-3 shadow-sm border border-primary-100">
                        <p className="font-bold text-navy">Penn Dental</p>
                        <p className="text-gray-500 text-xs">UPenn Graduate</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 shadow-sm border border-primary-100">
                        <p className="font-bold text-navy">Military</p>
                        <p className="text-gray-500 text-xs">Dental Service</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary-600 rounded-2xl px-5 py-3 shadow-lg">
                  <div className="text-white text-sm font-bold">Accepting New Patients</div>
                  <div className="text-primary-200 text-xs">Lanham, MD</div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div>
                <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide mb-3">
                  Meet Your Dentist
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
                  Dr. Thao-Trang Nguyen, DMD
                </h2>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Dr. Nguyen founded Lanham Smiles on a simple belief: every patient
                  deserves excellent dental care delivered with genuine warmth and
                  zero judgment. A graduate of the{" "}
                  <span className="font-semibold text-navy">
                    University of Pennsylvania School of Dental Medicine
                  </span>
                  , she brings both elite training and a deeply personal approach to
                  every appointment.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Her background includes serving in{" "}
                  <span className="font-semibold text-navy">military dental service</span>,
                  where she learned to treat patients quickly, compassionately, and
                  effectively in high-pressure environments. Today, she channels that
                  same dedication into caring for Lanham families — from toddlers getting
                  their first check-up to adults finally ready to love their smile again.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Award, value: "Penn Dental", label: "DMD Graduate" },
                    { icon: ShieldCheck, value: "Military", label: "Dental Service" },
                    { icon: Heart, value: "Non-Judgmental", label: "Philosophy" },
                    { icon: Users, value: "All Ages", label: "Family Dentistry" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-primary-50 rounded-xl p-4 flex items-start gap-3 border border-primary-100"
                    >
                      <stat.icon className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-navy text-sm">{stat.value}</div>
                        <div className="text-gray-500 text-xs">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/about" className="btn-primary">
                    <Award className="w-4 h-4" />
                    Meet Dr. Nguyen
                  </Link>
                  <Link href="/book" className="btn-outline">
                    <Calendar className="w-4 h-4" />
                    Book an Appointment
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">
              Everything Your Family&apos;s Smile Needs
            </h2>
            <p className="section-subheading mx-auto">
              From routine cleanings to full smile transformations — we provide
              comprehensive dental care for every age and every budget.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-3 gap-6">
            {homeServices.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.1}>
                <Link href={service.href} className="group block">
                  <div className="card h-full hover:border-primary-200 group-hover:-translate-y-1 transition-all duration-300">
                    <div
                      className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <service.icon className={`w-6 h-6 ${service.color.split(" ")[1]}`} />
                    </div>
                    <h3 className="font-bold text-navy text-lg mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <ul className="space-y-2 mb-4">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-1 text-primary-600 text-sm font-semibold mt-auto">
                      See all services
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll className="text-center mt-10">
            <Link href="/services" className="btn-outline">
              View All Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* New Patient Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              New to Lanham Smiles? Here&apos;s What to Expect.
            </h2>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              Getting started is simple. We&apos;ll walk you through everything — from your
              first call to your very first smile in our chair.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {newPatientSteps.map((step, i) => (
              <AnimateOnScroll key={step.title} delay={i * 0.1}>
                <div className="bg-white/10 rounded-2xl p-7 border border-white/20 text-center">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-primary-200 text-sm font-bold mb-2">
                    Step {i + 1}
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-primary-100 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/patient-forms"
                className="btn-white"
              >
                <FileText className="w-4 h-4" />
                Download Patient Forms
              </Link>
              <Link
                href="/new-patients"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                Insurance &amp; Financing Info
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">What Our Patients Are Saying</h2>
            <p className="section-subheading mx-auto">
              Don&apos;t just take our word for it — hear from the Lanham families
              we&apos;ve had the privilege of caring for.
            </p>
            <div className="flex items-center justify-center gap-2 mt-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-gray-700 font-semibold ml-2">4.9 / 5.0</span>
              <span className="text-gray-400 text-sm">· 200+ Reviews</span>
            </div>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <AnimateOnScroll key={review.name} delay={i * 0.08}>
                <div className="card h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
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
                      <p className="font-semibold text-navy text-sm">{review.name}</p>
                      <p className="text-xs text-gray-500">Lanham, MD</p>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll className="text-center mt-10">
            <Link href="/reviews" className="btn-outline">
              Read All Reviews
              <ChevronRight className="w-4 h-4" />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Location / Map / Hours */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">Find Us in Lanham</h2>
            <p className="section-subheading mx-auto">
              Conveniently located on Annapolis Road with easy parking. Come see us!
            </p>
          </AnimateOnScroll>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Map embed */}
            <AnimateOnScroll direction="left">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-80 lg:h-96">
                <iframe
                  src="https://maps.google.com/maps?q=9500+Annapolis+Road+Suite+C6+Lanham+MD+20706&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lanham Smiles location map"
                  aria-label="Map showing Lanham Smiles at 9500 Annapolis Road, Lanham MD"
                />
              </div>
            </AnimateOnScroll>

            {/* Contact info + hours */}
            <AnimateOnScroll direction="right">
              <div className="space-y-6">
                <div className="card">
                  <h3 className="font-bold text-navy text-lg mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    Location &amp; Contact
                  </h3>
                  <div className="space-y-3 text-sm">
                    <p className="text-gray-700">
                      <span className="font-semibold">Address:</span>{" "}
                      9500 Annapolis Road, Suite C6, Lanham, MD 20706
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Phone:</span>{" "}
                      <a
                        href={`tel:${practiceInfo.phoneRaw}`}
                        className="text-primary-600 font-semibold hover:underline"
                      >
                        {practiceInfo.phone}
                      </a>
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Email:</span>{" "}
                      <a
                        href={`mailto:${practiceInfo.email}`}
                        className="text-primary-600 hover:underline"
                      >
                        {practiceInfo.email}
                      </a>
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=9500+Annapolis+Road+Suite+C6+Lanham+MD+20706"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
                  >
                    <MapPin className="w-4 h-4" />
                    Get Directions
                  </a>
                </div>

                <div className="card">
                  <h3 className="font-bold text-navy text-lg mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary-600" />
                    Office Hours
                  </h3>
                  <div className="space-y-2">
                    {[
                      { day: "Monday", hours: "8:00 AM – 5:00 PM" },
                      { day: "Tuesday", hours: "8:00 AM – 5:00 PM" },
                      { day: "Wednesday", hours: "8:00 AM – 5:00 PM" },
                      { day: "Thursday", hours: "8:00 AM – 5:00 PM" },
                      { day: "Friday", hours: "8:00 AM – 4:00 PM" },
                      { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
                      { day: "Sunday", hours: "Closed" },
                    ].map(({ day, hours }) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-gray-500 w-24">{day}</span>
                        <span
                          className={`font-medium ${
                            hours === "Closed" ? "text-gray-400" : "text-gray-800"
                          }`}
                        >
                          {hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Book Your Visit Today
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Ready to experience dental care that feels different? New patients
              always welcome. We can&apos;t wait to meet your family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="btn-white"
              >
                <Calendar className="w-5 h-5" />
                Schedule Appointment
              </Link>
              <a
                href={`tel:${practiceInfo.phoneRaw}`}
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call {practiceInfo.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
