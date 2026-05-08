import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Heart,
  Phone,
  Shield,
  Smile,
  Star,
  Users,
} from "lucide-react";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Dr. Thao-Trang Nguyen, DMD | Meet Your Dentist",
  description:
    "Meet Dr. Thao-Trang Nguyen, DMD — a University of Pennsylvania graduate with military dental service experience. Providing compassionate family dentistry in Lanham, MD.",
};

const credentials = [
  {
    icon: GraduationCap,
    title: "University of Pennsylvania",
    subtitle: "Doctor of Dental Medicine (DMD)",
    description:
      "Dr. Nguyen earned her DMD from Penn Dental Medicine, one of the nation's top-ranked dental schools, where she received rigorous clinical and academic training.",
  },
  {
    icon: Shield,
    title: "Military Dental Service",
    subtitle: "U.S. Armed Forces",
    description:
      "Dr. Nguyen served as a military dentist, delivering comprehensive dental care in demanding environments. This experience shaped her efficiency, calm under pressure, and deep respect for every patient.",
  },
  {
    icon: Award,
    title: "Continuing Education",
    subtitle: "Ongoing Training",
    description:
      "Dr. Nguyen regularly attends advanced continuing education in implants, Invisalign, cosmetic dentistry, and pediatric care to keep her skills at the forefront of modern dentistry.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Non-Judgmental",
    description:
      "We welcome patients who haven't seen a dentist in years. Zero shame, only forward progress.",
  },
  {
    icon: Smile,
    title: "Comfortable",
    description:
      "From warm blankets to gentle technique, we do everything possible to make your visit relaxed.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent",
    description:
      "We explain every step and provide clear pricing before any treatment begins. No surprises.",
  },
  {
    icon: Users,
    title: "Family-Friendly",
    description:
      "We love treating whole families — children and adults — under one caring roof.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Meet Your Dentist
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Dr. Thao-Trang{" "}
              <span className="text-primary-300">Nguyen, DMD</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A Penn Dental graduate with military service experience, committed
              to bringing world-class, compassionate dental care to every
              patient in Lanham.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll direction="left">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl h-[500px] flex items-center justify-center border border-primary-100">
                  <div className="text-center px-8">
                    <div className="w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <span className="text-white font-bold text-4xl">TN</span>
                    </div>
                    <p className="font-bold text-navy text-2xl mb-1">
                      Dr. Thao-Trang Nguyen
                    </p>
                    <p className="text-primary-600 font-semibold mb-2">DMD</p>
                    <p className="text-gray-600 text-sm mb-4">
                      General &amp; Family Dentistry · Lanham Smiles
                    </p>
                    <div className="flex justify-center gap-1 mb-5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-white rounded-xl p-3 shadow-sm border border-primary-100 text-center">
                        <p className="font-bold text-navy">Penn Dental</p>
                        <p className="text-xs text-gray-500">University of PA</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 shadow-sm border border-primary-100 text-center">
                        <p className="font-bold text-navy">Military</p>
                        <p className="text-xs text-gray-500">Dental Service</p>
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
                <h2 className="text-3xl font-bold text-navy mb-6">
                  Dentistry That Truly Cares
                </h2>
                <div className="space-y-5 text-gray-600 leading-relaxed">
                  <p>
                    Dr. Thao-Trang Nguyen founded Lanham Smiles Family Dentistry with
                    a singular mission: to bring elite, compassionate dental care to the
                    Lanham community — care that&apos;s transparent, judgment-free, and
                    genuinely centered on you.
                  </p>
                  <p>
                    A graduate of the{" "}
                    <span className="font-semibold text-navy">
                      University of Pennsylvania School of Dental Medicine
                    </span>
                    , Dr. Nguyen trained at one of the most rigorous dental programs
                    in the country. She went on to serve in{" "}
                    <span className="font-semibold text-navy">military dental service</span>,
                    where she provided comprehensive care to service members under challenging
                    conditions — an experience that profoundly shaped her ability to stay
                    calm, efficient, and empathetic under any circumstance.
                  </p>
                  <p>
                    Today, Dr. Nguyen brings that same precision and warmth to the families
                    of Lanham, Maryland. Whether you&apos;re bringing in your child for their
                    first exam, finally addressing a cavity you&apos;ve been nervous about,
                    or exploring Invisalign for the first time — she meets you exactly
                    where you are, without judgment.
                  </p>
                  <p>
                    Her philosophy is simple:{" "}
                    <span className="font-semibold text-navy italic">
                      &ldquo;Great dental care should never feel scary.&rdquo;
                    </span>{" "}
                    She makes sure it doesn&apos;t.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <Link href="/book" className="btn-primary">
                    <Calendar className="w-4 h-4" />
                    Book With Dr. Nguyen
                  </Link>
                  <a href={`tel:${practiceInfo.phoneRaw}`} className="btn-outline">
                    <Phone className="w-4 h-4" />
                    {practiceInfo.phone}
                  </a>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">Education &amp; Experience</h2>
            <p className="section-subheading mx-auto">
              Dr. Nguyen&apos;s training spans elite academic dentistry and real-world
              service — a combination that makes her exceptionally prepared to care for your family.
            </p>
          </AnimateOnScroll>
          <div className="grid md:grid-cols-3 gap-6">
            {credentials.map((cred, i) => (
              <AnimateOnScroll key={cred.title} delay={i * 0.1}>
                <div className="card h-full">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                    <cred.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-1">{cred.title}</h3>
                  <p className="text-primary-600 text-sm font-semibold mb-3">{cred.subtitle}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{cred.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Philosophy */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Practice Philosophy
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              These aren&apos;t just words on a wall. They&apos;re how we greet every
              patient, every single day.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <AnimateOnScroll key={val.title} delay={i * 0.1}>
                <div className="bg-white/10 rounded-2xl p-6 border border-white/15 text-center h-full">
                  <div className="w-12 h-12 bg-primary-600/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <val.icon className="w-6 h-6 text-primary-300" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">{val.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{val.description}</p>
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
              Ready to Meet Dr. Nguyen?
            </h2>
            <p className="text-primary-100 mb-8">
              We&apos;re accepting new patients at Lanham Smiles. Come experience
              dental care that&apos;s built around you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book" className="btn-white">
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </Link>
              <Link
                href="/new-patients"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                New Patient Info
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
