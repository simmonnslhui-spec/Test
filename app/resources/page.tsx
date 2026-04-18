import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  Download,
  Shield,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Phone,
  ChevronRight,
  Info,
  Clock,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Patient Resources",
  description:
    "New patient forms, insurance information, financing options, and office policies for Nguyen Dental Group — serving Lanham and Clinton, MD.",
};

const newPatientForms = [
  {
    name: "New Patient Registration Form",
    description:
      "Complete personal information, contact details, and medical history overview.",
    size: "2 pages · PDF",
  },
  {
    name: "Medical History Form",
    description:
      "Comprehensive medical and dental history including current medications and allergies.",
    size: "3 pages · PDF",
  },
  {
    name: "HIPAA Privacy Notice & Consent",
    description:
      "Our privacy practices notice and authorization for treatment and release of records.",
    size: "2 pages · PDF",
  },
  {
    name: "Insurance Verification Authorization",
    description:
      "Allows our office to verify your insurance benefits prior to your appointment.",
    size: "1 page · PDF",
  },
  {
    name: "Financial Policy & Payment Agreement",
    description:
      "Our office payment policies, co-pay guidelines, and cancellation policy summary.",
    size: "1 page · PDF",
  },
];

const acceptedInsurance = [
  "MetLife",
  "Delta Dental",
  "United Healthcare",
  "Blue Cross Blue Shield",
  "Aetna",
  "Cigna",
  "Humana",
  "Guardian",
  "Principal",
  "Sun Life",
  "Ameritas",
  "Lincoln Financial",
  "GEHA",
  "United Concordia",
  "Careington",
  "CareCredit",
];

export default function ResourcesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-navy to-navy-light text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Patient Resources
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Everything You Need to{" "}
              <span className="text-primary-300">Get Started</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              New to Nguyen Dental Group? Find all the forms, insurance
              information, and resources you need to prepare for your first
              visit.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      <div className="bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

          {/* New Patient Forms */}
          <AnimateOnScroll>
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">
                    New Patient Forms
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    Download, complete, and bring to your first appointment —
                    or arrive 15 minutes early to fill them out in office.
                  </p>
                </div>
              </div>

              <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mb-6 flex items-start gap-3">
                <Info className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <p className="text-primary-800 text-sm">
                  <strong>Pro tip:</strong> Completing forms at home saves time
                  at your appointment. You can also email completed forms to{" "}
                  <a
                    href="mailto:info@nguyendentalgroup.com"
                    className="underline hover:no-underline"
                  >
                    info@nguyendentalgroup.com
                  </a>{" "}
                  before your visit.
                </p>
              </div>

              <div className="space-y-3">
                {newPatientForms.map((form) => (
                  <div
                    key={form.name}
                    className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center justify-between gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">
                          {form.name}
                        </p>
                        <p className="text-gray-500 text-xs mt-0.5">
                          {form.description}
                        </p>
                        <span className="inline-block text-xs text-gray-400 mt-1">
                          {form.size}
                        </span>
                      </div>
                    </div>
                    <a
                      href="#"
                      className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold text-sm bg-primary-50 hover:bg-primary-100 px-4 py-2.5 rounded-lg transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </AnimateOnScroll>

          {/* Insurance */}
          <AnimateOnScroll>
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">
                    Insurance We Accept
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    We accept most major PPO dental insurance plans. Call your
                    location to verify coverage before your visit.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
                {acceptedInsurance.map((ins) => (
                  <div
                    key={ins}
                    className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-center text-center hover:border-primary-200 transition-colors"
                  >
                    <div>
                      <Shield className="w-5 h-5 text-primary-300 mx-auto mb-1.5" />
                      <span className="text-sm font-semibold text-gray-700">
                        {ins}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-navy mb-3">
                  Insurance FAQs
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      q: "Do you accept Medicaid or Medicare?",
                      a: "We currently accept PPO plans only. We do not accept Medicaid or Medicare at this time. However, we offer flexible financing options through CareCredit and LendingClub.",
                    },
                    {
                      q: "What if my insurance isn't listed?",
                      a: "We may still be able to work with your plan as an out-of-network provider. Call us and we'll verify your benefits at no charge.",
                    },
                    {
                      q: "What do I need to bring to my appointment?",
                      a: "Please bring your insurance card, a valid photo ID, and your completed new patient forms. Arriving 15 minutes early is always appreciated.",
                    },
                  ].map((faq) => (
                    <div
                      key={faq.q}
                      className="pb-4 border-b border-gray-50 last:border-0 last:pb-0"
                    >
                      <p className="font-semibold text-navy text-sm mb-1.5">
                        {faq.q}
                      </p>
                      <p className="text-gray-600 text-sm">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </AnimateOnScroll>

          {/* Financing */}
          <AnimateOnScroll>
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">
                    Financing Options
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    Don&apos;t let cost stand between you and a healthy smile.
                    We offer flexible payment options.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {/* CareCredit */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">CC</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-navy">CareCredit</h3>
                      <p className="text-xs text-gray-500">
                        Healthcare Credit Card
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    CareCredit is a healthcare credit card designed to help
                    manage out-of-pocket expenses. Apply in minutes and get a
                    decision right away.
                  </p>
                  <ul className="space-y-2 mb-5">
                    {[
                      "0% interest promotional financing",
                      "6, 12, 18, or 24 month plans",
                      "No annual fee",
                      "Accepted at all 3 locations",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#"
                    className="btn-primary text-sm py-2.5 w-full justify-center"
                  >
                    Apply for CareCredit
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>

                {/* LendingClub */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">LC</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-navy">LendingClub</h3>
                      <p className="text-xs text-gray-500">
                        Patient Financing
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    LendingClub Patient Solutions offers affordable monthly
                    payment plans with competitive rates for dental procedures
                    large and small.
                  </p>
                  <ul className="space-y-2 mb-5">
                    {[
                      "Financing up to $50,000",
                      "Fixed monthly payments",
                      "No prepayment penalties",
                      "Quick 2-minute application",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#"
                    className="btn-outline text-sm py-2.5 w-full justify-center"
                  >
                    Apply for LendingClub
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </section>
          </AnimateOnScroll>

          {/* Cancellation Policy */}
          <AnimateOnScroll>
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">
                    Cancellation Policy
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    We respect your time — please respect ours.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy mb-1">
                        24-Hour Cancellation Notice
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We kindly ask that you provide at least{" "}
                        <strong>24 hours&apos; notice</strong> if you need to
                        cancel or reschedule your appointment. This allows us to
                        offer the time slot to another patient in need.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy mb-1">
                        Late Cancellations & No-Shows
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Appointments cancelled with less than 24 hours&apos;
                        notice or missed without notification may be subject to
                        a{" "}
                        <strong>$50 cancellation fee</strong>. Repeated
                        no-shows may result in a requirement to prepay for
                        future appointments.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy mb-1">
                        How to Cancel or Reschedule
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        To cancel or reschedule, please call your office
                        location directly during business hours, or leave a
                        voicemail after hours:
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="tel:3014590914"
                          className="flex items-center gap-2 bg-primary-50 text-primary-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-100 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          Lanham: (301) 459-0914
                        </a>
                        <a
                          href="tel:3018682004"
                          className="flex items-center gap-2 bg-primary-50 text-primary-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-100 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          Clinton: (301) 868-2004
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <Info className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy mb-1">
                        Emergency Exceptions
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We understand that true emergencies happen. Please
                        contact us as soon as possible and we will work with you
                        on a case-by-case basis. Cancellation fees are always
                        waived for documented medical emergencies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </AnimateOnScroll>

        </div>
      </div>

      {/* Bottom CTA */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold mb-4">Ready to Book?</h2>
            <p className="text-gray-300 mb-8">
              New patients are always welcome at all three of our Maryland
              locations. Our team is here to make your experience as smooth as
              possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Your First Appointment
              </Link>
              <Link
                href="/locations"
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <ChevronRight className="w-5 h-5" />
                Find a Location
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
