import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Search,
  ClipboardCheck,
  Smile,
  ShieldCheck,
  Sparkles,
  Activity,
  Scissors,
  Droplets,
  Award,
  Link2,
  Anchor,
  LayoutGrid,
  Zap,
  Box,
  Sun,
  Layers,
  PenTool,
  Grid2X2,
  Calendar,
  Phone,
  ChevronRight,
} from "lucide-react";
import { services, serviceCategories } from "@/data/services";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Dental Services — Preventive, Restorative & Cosmetic",
  description:
    "Lanham Smiles offers comprehensive dental services including cleanings, crowns, implants, Invisalign, whitening, veneers, and more. Serving Lanham, MD families.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Search,
  ClipboardCheck,
  Smile,
  ShieldCheck,
  Sparkles,
  Activity,
  Scissors,
  Droplet: Droplets,
  Award,
  Link: Link2,
  Anchor,
  Grid: LayoutGrid,
  Zap,
  Box,
  Sun,
  Layers,
  PenTool,
  Puzzle: Grid2X2,
};

const categoryColors: Record<
  string,
  { bg: string; text: string; icon: string; border: string; heading: string; accent: string }
> = {
  preventive: {
    bg: "bg-blue-50",
    text: "text-primary-600",
    icon: "bg-primary-100",
    border: "border-primary-100",
    heading: "text-primary-700",
    accent: "bg-primary-600",
  },
  restorative: {
    bg: "bg-indigo-50",
    text: "text-indigo-600",
    icon: "bg-indigo-100",
    border: "border-indigo-100",
    heading: "text-indigo-700",
    accent: "bg-indigo-600",
  },
  cosmetic: {
    bg: "bg-purple-50",
    text: "text-purple-600",
    icon: "bg-purple-100",
    border: "border-purple-100",
    heading: "text-purple-700",
    accent: "bg-purple-600",
  },
};


export default function ServicesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Our Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Everything Your{" "}
              <span className="text-primary-300">Smile Needs</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              From your child&apos;s first cleaning to your own smile makeover,
              Lanham Smiles provides comprehensive dental care for the whole
              family in one welcoming place.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services by Category */}
      <div>
        {serviceCategories.map((category, catIndex) => {
          const categoryServices = services.filter(
            (s) => s.category === category.id
          );
          const colors = categoryColors[category.id];

          return (
            <section
              key={category.id}
              id={category.id}
              className={`py-16 lg:py-20 scroll-mt-24 ${catIndex % 2 === 1 ? "bg-white" : "bg-warm-white"}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimateOnScroll className="mb-12">
                  <div className="flex items-center gap-4">
                    <div className={`w-1.5 h-14 rounded-full ${colors.accent}`} />
                    <div>
                      <h2 className="text-3xl font-bold text-navy">
                        {category.label}
                      </h2>
                      <p className="text-gray-500 text-sm mt-1">
                        {category.id === "preventive" &&
                          "Keep your smile healthy and prevent problems before they start."}
                        {category.id === "restorative" &&
                          "Repair damage and restore function and beauty to your smile."}
                        {category.id === "cosmetic" &&
                          "Enhance your appearance for a smile you love to share."}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {categoryServices.map((service, i) => {
                    const IconComponent = iconMap[service.icon] || ShieldCheck;
                    return (
                      <AnimateOnScroll key={service.id} delay={(i % 4) * 0.08}>
                        <div
                          className={`bg-white rounded-2xl border ${colors.border} p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 h-full flex flex-col`}
                        >
                          <div
                            className={`w-11 h-11 ${colors.icon} rounded-xl flex items-center justify-center mb-4 shrink-0`}
                          >
                            <IconComponent className={`w-5 h-5 ${colors.text}`} />
                          </div>
                          <h3 className={`font-bold text-base mb-2 ${colors.heading}`}>
                            {service.name}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed flex-1">
                            {service.description}
                          </p>
                          <Link
                            href="/book"
                            className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold ${colors.text} hover:opacity-70 transition-opacity`}
                          >
                            Book This Service
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </AnimateOnScroll>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Emergency strip */}
      <section className="py-12 bg-red-50 border-y border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-red-900 text-lg">
                    Dental Emergency?
                  </h3>
                  <p className="text-red-700 text-sm mt-1">
                    Tooth pain, broken tooth, lost filling or crown — call us
                    right away. We do our best to accommodate same-day urgent
                    appointments.
                  </p>
                </div>
              </div>
              <a
                href={`tel:${practiceInfo.phoneRaw}`}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2 text-sm shrink-0"
              >
                <Phone className="w-4 h-4" />
                Call {practiceInfo.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold mb-4">
              Not Sure Where to Start?
            </h2>
            <p className="text-gray-300 mb-8">
              Book a new patient exam and Dr. Nguyen will create a personalized
              treatment plan tailored to your smile goals and budget — with no
              pressure and no judgment.
            </p>
            <Link
              href="/book"
              className="btn-primary text-base py-4 px-8"
            >
              <Calendar className="w-5 h-5" />
              Schedule a New Patient Exam
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
