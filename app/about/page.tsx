import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  MapPin,
  Calendar,
  Heart,
  Users,
  CheckCircle2,
  Star,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Dr. Nguyen and the team at Nguyen Dental Group — Maryland's trusted family dental practice with three locations in Lanham, Clinton, and Oxen Hill.",
};

const milestones = [
  {
    year: "2009",
    title: "Founded in Lanham",
    description:
      "Dr. Nguyen opened the first Nguyen Dental Group office in Lanham, MD, with a vision to provide compassionate, high-quality dental care to underserved families in Prince George's County.",
  },
  {
    year: "2014",
    title: "Invisalign Certification",
    description:
      "Dr. Nguyen became a certified Invisalign provider, expanding smile transformation options for patients seeking discreet orthodontic treatment without traditional braces.",
  },
  {
    year: "2018",
    title: "Clinton Office Opens",
    description:
      "Growing demand led to the opening of our Clinton location, extending convenient care to families throughout southern Prince George's County.",
  },
  {
    year: "2025",
    title: "Oxen Hill Expansion",
    description:
      "Nguyen Dental Group continues to grow with our newest location in Oxen Hill — bringing expert dental care even closer to more Maryland families.",
  },
];

const teamMembers = [
  {
    name: "Dr. Nguyen, DDS",
    role: "Lead Dentist & Founder",
    bio: "Graduate of the University of Maryland School of Dentistry. Specializes in restorative and cosmetic dentistry with over 15 years of experience.",
    credentials: ["ADA Member", "MSDA Member", "Invisalign Certified"],
    initials: "DN",
  },
  {
    name: "Sarah K., RDH",
    role: "Lead Dental Hygienist",
    bio: "Registered dental hygienist with 10 years of experience. Specializes in periodontal care and patient education. Known for her gentle technique and warm bedside manner.",
    credentials: ["Registered Dental Hygienist", "ADHA Member"],
    initials: "SK",
  },
  {
    name: "Maria L.",
    role: "Office Manager",
    bio: "With over 12 years in dental practice management, Maria ensures every patient experience is seamless — from scheduling to insurance coordination and beyond.",
    credentials: ["Dental Office Management Certified", "HIPAA Compliance Officer"],
    initials: "ML",
  },
];

const credentials = [
  { label: "ADA Member", description: "American Dental Association" },
  { label: "MSDA Member", description: "Maryland State Dental Association" },
  { label: "Invisalign Certified", description: "Clear Aligner Provider" },
  { label: "15+ Years Experience", description: "Practicing Since 2009" },
  { label: "OSHA Compliant", description: "Safety Standards Certified" },
  { label: "HIPAA Compliant", description: "Patient Privacy Protected" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy to-navy-light text-white py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll>
              <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
                About Us
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                The Dental Team That <span className="text-primary-300">Wins For You</span>
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded by Dr. Nguyen in 2009, our practice was built on one
                belief: every patient deserves exceptional dental care delivered
                with genuine compassion — no matter how long it&apos;s been
                since their last visit.
              </p>
              <p className="text-gray-300 leading-relaxed mb-8">
                Today, Nguyen Dental Group serves thousands of Maryland families
                across three convenient locations in Lanham, Clinton, and Oxen
                Hill. Our name means{" "}
                <span className="text-primary-300 font-semibold italic">
                  Win
                </span>{" "}
                in Vietnamese — and we&apos;re here to make sure your smile
                wins, too.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "No Judgment",
                  "Accepting New Patients",
                  "Family-Friendly",
                  "Same-Day Emergencies",
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right" className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "15+", label: "Years Serving Maryland" },
                    { value: "5,000+", label: "Happy Patients" },
                    { value: "3", label: "Convenient Locations" },
                    { value: "4.9★", label: "Average Google Rating" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white/10 rounded-2xl p-5 text-center"
                    >
                      <div className="text-3xl font-bold text-primary-300 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-gray-300 text-xs leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-primary-50 border-y border-primary-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <Heart className="w-10 h-10 text-primary-600 mx-auto mb-4" aria-hidden="true" />
            <blockquote className="text-2xl sm:text-3xl font-bold text-navy leading-snug mb-4">
              &ldquo;We believe every patient deserves a dentist who listens,
              explains, and genuinely cares — not just about your teeth, but
              about your life.&rdquo;
            </blockquote>
            <p className="text-gray-500 font-medium">— Dr. Nguyen, Founder</p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Meet Dr. Nguyen */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimateOnScroll direction="left">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl h-96 lg:h-[520px] flex items-center justify-center relative overflow-hidden">
                <div className="text-center text-primary-800 px-8">
                  <div className="w-28 h-28 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-5xl font-bold">N</span>
                  </div>
                  <p className="font-bold text-2xl text-navy">Dr. Nguyen, DDS</p>
                  <p className="text-primary-700 mt-1">
                    General & Cosmetic Dentistry
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {["ADA Member", "Invisalign Certified"].map((badge) => (
                      <span
                        key={badge}
                        className="bg-white/60 text-primary-800 text-xs font-semibold px-3 py-1 rounded-full border border-primary-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide mb-3">
                Meet Your Dentist
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-2">
                Dr. Nguyen, DDS
              </h2>
              <p className="text-gray-500 text-lg italic mb-6">
                &ldquo;Nguyen means Win in Vietnamese — and every patient
                deserves to win their smile back.&rdquo;
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Dr. Nguyen grew up in Prince George&apos;s County and returned
                here after graduating from the University of Maryland School of
                Dentistry with honors. She founded Nguyen Dental Group in 2009
                with a clear mission: to provide the kind of attentive,
                judgment-free dental care she wished every family in Maryland
                could access.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A member of the American Dental Association (ADA) and the
                Maryland State Dental Association (MSDA), Dr. Nguyen stays
                current with the latest advances in dental medicine through
                ongoing continuing education. She is certified in Invisalign
                clear aligner therapy and specializes in both restorative and
                cosmetic dentistry.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Outside the office, Dr. Nguyen is deeply committed to the
                community. She volunteers with local school dental screenings,
                participates in free dental care events, and mentors dental
                students at her alma mater. Her philosophy is simple: a healthy
                smile changes lives.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "ADA Member",
                  "MSDA Member",
                  "Invisalign Certified",
                  "15+ Years Experience",
                  "UMD School of Dentistry",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="bg-primary-50 text-primary-700 border border-primary-200 text-sm font-semibold px-3 py-1.5 rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <Link href="/book" className="btn-primary">
                <Calendar className="w-5 h-5" aria-hidden="true" />
                Schedule With Dr. Nguyen
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading mb-3">
              Meet the Whole Team
            </h2>
            <p className="section-subheading mx-auto">
              Our team of experienced dental professionals is committed to
              making every visit exceptional.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <AnimateOnScroll key={member.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">
                      {member.initials}
                    </span>
                  </div>
                  <h3 className="font-bold text-navy text-lg">{member.name}</h3>
                  <p className="text-primary-600 text-sm font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.credentials.map((cred) => (
                      <span
                        key={cred}
                        className="bg-gray-50 border border-gray-200 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              From One Office to Three
            </h2>
          </AnimateOnScroll>

          <div className="space-y-0">
            {milestones.map((milestone, i) => (
              <AnimateOnScroll key={milestone.year} delay={i * 0.1}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white">
                      {milestone.year.slice(2)}
                    </div>
                    {i < milestones.length - 1 && (
                      <div className="w-0.5 bg-primary-800 flex-1 my-2" />
                    )}
                  </div>
                  <div className="pb-10">
                    <span className="text-primary-400 text-sm font-bold">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Community Involvement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide mb-3">
                Giving Back
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
                Community Is at the Heart of Everything We Do
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nguyen Dental Group is proud to be a deeply rooted part of the
                Prince George&apos;s County community. We believe that oral
                health access is a right, not a privilege — and we work hard to
                make that a reality for everyone.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                From free dental screenings at local schools to sponsoring
                community health fairs and participating in Give Kids a Smile
                Day, our team volunteers hundreds of hours each year to bring
                quality dental care to those who need it most.
              </p>
              <div className="space-y-3">
                {[
                  "Annual free dental screening events for PG County school children",
                  "Participation in Give Kids a Smile Day",
                  "Discounted care for uninsured seniors through our Community Care Program",
                  "Dr. Nguyen mentors dental students at UMD School of Dentistry",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="bg-primary-50 rounded-3xl p-8 border border-primary-100">
                <div className="grid grid-cols-2 gap-5">
                  {[
                    {
                      icon: Users,
                      value: "500+",
                      label: "Community Members Served Free",
                    },
                    {
                      icon: BookOpen,
                      value: "12",
                      label: "School Screenings Per Year",
                    },
                    {
                      icon: Heart,
                      value: "200+",
                      label: "Volunteer Hours Annually",
                    },
                    {
                      icon: Star,
                      value: "4.9",
                      label: "Average Community Rating",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-white rounded-2xl p-5 text-center border border-primary-100"
                    >
                      <item.icon className="w-7 h-7 text-primary-600 mx-auto mb-2" aria-hidden="true" />
                      <div className="text-2xl font-bold text-primary-600">
                        {item.value}
                      </div>
                      <div className="text-gray-600 text-xs mt-1 leading-tight">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Credentials Wall */}
      <section className="py-16 bg-warm-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-10">
            <h2 className="section-heading mb-3">
              Credentials & Certifications
            </h2>
            <p className="section-subheading mx-auto">
              Our commitment to the highest standards of care and compliance.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {credentials.map((cred, i) => (
              <AnimateOnScroll key={cred.label} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center hover:border-primary-200 hover:shadow-md transition-all">
                  <ShieldCheck className="w-8 h-8 text-primary-600 mx-auto mb-3" aria-hidden="true" />
                  <p className="font-bold text-navy text-xs leading-tight">
                    {cred.label}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">{cred.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Location Badges */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-10">
            <h2 className="section-heading mb-3">Visit Us at Any Location</h2>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                name: "Lanham Office",
                address: "7500 Greenway Center Dr, Suite 150",
                city: "Lanham, MD 20706",
                phone: "(301) 459-0914",
                status: "Open",
              },
              {
                name: "Clinton Office",
                address: "9100 Woodyard Rd, Suite 200",
                city: "Clinton, MD 20735",
                phone: "(301) 868-2004",
                status: "Open",
              },
              {
                name: "Oxen Hill Office",
                address: "6196 Oxon Hill Rd",
                city: "Oxen Hill, MD 20745",
                phone: "(301) 459-0914",
                status: "Coming Soon",
              },
            ].map((loc) => (
              <div
                key={loc.name}
                className={`rounded-2xl border p-6 ${
                  loc.status === "Coming Soon"
                    ? "bg-amber-50 border-amber-200"
                    : "bg-primary-50 border-primary-100"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-navy">{loc.name}</h3>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      loc.status === "Coming Soon"
                        ? "bg-amber-500 text-white"
                        : "bg-green-500 text-white"
                    }`}
                  >
                    {loc.status}
                  </span>
                </div>
                <div className="space-y-1.5 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {loc.address}
                      <br />
                      {loc.city}
                    </span>
                  </div>
                  {loc.status !== "Coming Soon" && (
                    <a
                      href={`tel:${loc.phone.replace(/[^0-9]/g, "")}`}
                      className="flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
                    >
                      {loc.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <Award className="w-10 h-10 text-primary-200 mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-3xl font-bold mb-4">
              Ready to Experience the Nguyen Difference?
            </h2>
            <p className="text-primary-100 mb-8">
              Join 5,000+ Maryland patients who trust Nguyen Dental Group for
              their family&apos;s dental care. New patients always welcome.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-white text-primary-700 hover:bg-primary-50 font-semibold px-8 py-4 rounded-full transition-colors inline-flex items-center justify-center gap-2"
                aria-label="Book an appointment"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link
                href="/locations"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-colors inline-flex items-center justify-center gap-2"
                aria-label="Find a location"
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
                Find a Location
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
