import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Phone,
  Printer,
} from "lucide-react";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Patient Forms | Download New Patient Paperwork",
  description:
    "Download and complete your Lanham Smiles new patient forms before your first appointment. Save time and arrive ready for your visit with Dr. Nguyen.",
};

const forms = [
  {
    title: "New Patient Registration",
    description:
      "Complete personal and contact information for all new patients. Required for your first visit.",
    pages: "2 pages",
    icon: FileText,
    color: "text-primary-600",
    bg: "bg-primary-50",
  },
  {
    title: "Medical History Form",
    description:
      "Health history, current medications, and medical conditions that may affect your dental treatment.",
    pages: "2 pages",
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Dental Insurance Form",
    description:
      "Your insurance plan information so we can verify your benefits before your appointment.",
    pages: "1 page",
    icon: FileText,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "HIPAA Privacy Notice",
    description:
      "Our notice of privacy practices and your acknowledgment of patient rights under HIPAA.",
    pages: "1 page",
    icon: FileText,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    title: "Financial Policy Agreement",
    description:
      "Payment terms, insurance billing procedures, and our office financial policies.",
    pages: "1 page",
    icon: FileText,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
];

const instructions = [
  {
    icon: Download,
    title: "Download",
    description: "Click the download button next to each form and save the PDF to your device.",
  },
  {
    icon: Printer,
    title: "Print & Complete",
    description: "Print the forms and fill them out clearly in ink, or complete them digitally.",
  },
  {
    icon: FileText,
    title: "Bring to Your Visit",
    description: "Bring completed forms to your appointment or mail/email them in advance.",
  },
];

export default function PatientFormsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Patient Forms
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Get Ready for Your{" "}
              <span className="text-primary-300">First Visit</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mx-auto">
              Complete your paperwork in advance to save time at your
              appointment. Download the forms below.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {instructions.map((step, i) => (
              <AnimateOnScroll key={step.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div className="w-7 h-7 bg-primary-600 text-white rounded-full text-sm font-bold flex items-center justify-center mx-auto mb-3">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Forms List */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="section-heading">Available Forms</h2>
            <p className="section-subheading mx-auto">
              Download the forms that apply to your visit. First-time patients
              should complete all five.
            </p>
          </AnimateOnScroll>
          <div className="space-y-4">
            {forms.map((form, i) => (
              <AnimateOnScroll key={form.title} delay={i * 0.08}>
                <div className="card flex items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 ${form.bg} rounded-xl flex items-center justify-center shrink-0`}>
                      <form.icon className={`w-5 h-5 ${form.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy">{form.title}</h3>
                      <p className="text-gray-600 text-sm mt-0.5">{form.description}</p>
                      <span className="text-xs text-gray-400 mt-1 block">{form.pages} · PDF</span>
                    </div>
                  </div>
                  <button
                    className="shrink-0 flex items-center gap-2 bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
                    aria-label={`Download ${form.title}`}
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-10">
            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6">
              <h3 className="font-bold text-navy mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary-600" />
                Tips for Completing Your Forms
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Have your insurance card handy when completing the Insurance Form.</li>
                <li>• List <em>all</em> current medications, including vitamins and supplements.</li>
                <li>• If you have recent dental X-rays from your last dentist, please bring those too.</li>
                <li>• Questions? Call us at{" "}
                  <a href={`tel:${practiceInfo.phoneRaw}`} className="text-primary-600 font-semibold hover:underline">
                    {practiceInfo.phone}
                  </a>{" "}
                  — we&apos;re happy to help.</li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-white mb-4">
              Forms Ready? Let&apos;s Book Your Visit.
            </h2>
            <p className="text-gray-300 mb-8">
              Once your paperwork is complete, schedule your appointment online
              or give us a call.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book" className="btn-primary">
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <a
                href={`tel:${practiceInfo.phoneRaw}`}
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {practiceInfo.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
