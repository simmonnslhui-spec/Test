import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Phone,
  Shield,
  HelpCircle,
} from "lucide-react";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Insurance & Financing | Affordable Dental Care in Lanham MD",
  description:
    "Lanham Smiles accepts most PPO dental insurance plans and offers CareCredit financing. Learn about payment options for affordable dental care in Lanham, MD.",
};

const acceptedPlans = [
  "Delta Dental",
  "MetLife",
  "Cigna",
  "Aetna",
  "United Healthcare",
  "Blue Cross Blue Shield",
  "Guardian",
  "Humana",
  "Principal",
  "Sun Life",
  "Maryland Healthy Smiles",
  "Medicaid (select plans)",
];

const financingOptions = [
  {
    title: "CareCredit",
    description:
      "Apply for CareCredit healthcare financing — often available with 6-, 12-, or 18-month no-interest options for qualifying purchases. Widely accepted and easy to use.",
    badge: "Most Popular",
    color: "border-primary-200 bg-primary-50",
  },
  {
    title: "In-Office Payment Plans",
    description:
      "We work directly with patients who need flexible payment arrangements. Talk to our front desk team and we&apos;ll find a plan that fits your budget.",
    badge: null,
    color: "border-gray-100",
  },
  {
    title: "All Major Credit Cards",
    description:
      "We accept Visa, Mastercard, American Express, and Discover. Easy, straightforward payment at checkout.",
    badge: null,
    color: "border-gray-100",
  },
];

const insuranceFaqs = [
  {
    q: "Will you verify my insurance before my appointment?",
    a: "Yes. Our team will contact your insurer before your visit and explain exactly what's covered — including any out-of-pocket costs — before any treatment begins.",
  },
  {
    q: "What if I don't have dental insurance?",
    a: "Many of our patients don't carry insurance. We offer transparent cash pricing, flexible payment plans, and CareCredit financing to make care affordable for everyone.",
  },
  {
    q: "Do you accept Medicaid or Maryland Healthy Smiles?",
    a: "We accept Maryland Healthy Smiles and select Medicaid plans. Call us at (301) 459-0914 to confirm coverage for your specific plan before booking.",
  },
  {
    q: "How do I find out what my insurance covers?",
    a: "Call us and have your insurance card ready. Our team is happy to call your insurer on your behalf to get a full breakdown of your dental benefits.",
  },
  {
    q: "Will you submit claims to my insurance for me?",
    a: "Absolutely. We handle all insurance claim submissions on your behalf — you never have to deal with that paperwork yourself.",
  },
];

export default function InsurancePage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Insurance &amp; Financing
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Affordable Care for{" "}
              <span className="text-primary-300">Every Budget</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We accept most major PPO plans and offer flexible payment options
              so that cost is never a barrier to a healthy smile.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Accepted Insurance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7 text-primary-600" />
            </div>
            <h2 className="section-heading">Accepted Insurance Plans</h2>
            <p className="section-subheading mx-auto">
              We&apos;re in-network with most major PPO dental plans. Not sure
              if we take yours? Just call — we&apos;ll find out together.
            </p>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
            {acceptedPlans.map((plan) => (
              <div
                key={plan}
                className="flex items-center gap-2 bg-primary-50 border border-primary-100 rounded-xl px-4 py-3"
              >
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0" />
                <span className="text-sm font-semibold text-navy">{plan}</span>
              </div>
            ))}
          </div>
          <AnimateOnScroll className="text-center">
            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 max-w-2xl mx-auto">
              <p className="text-gray-700 text-sm mb-4">
                <span className="font-semibold">Don&apos;t see your plan listed?</span>{" "}
                We may still be in-network or able to bill as an out-of-network provider.
                Call us and we&apos;ll check your coverage before you come in.
              </p>
              <a href={`tel:${practiceInfo.phoneRaw}`} className="btn-primary text-sm">
                <Phone className="w-4 h-4" />
                Call to Verify Insurance
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Financing */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="section-heading">Payment &amp; Financing Options</h2>
            <p className="section-subheading mx-auto">
              We believe dental care shouldn&apos;t be delayed because of finances.
              Here&apos;s how we make it work for you.
            </p>
          </AnimateOnScroll>
          <div className="grid md:grid-cols-3 gap-6">
            {financingOptions.map((option, i) => (
              <AnimateOnScroll key={option.title} delay={i * 0.1}>
                <div className={`card border-2 ${option.color} h-full relative`}>
                  {option.badge && (
                    <span className="absolute -top-3 left-6 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {option.badge}
                    </span>
                  )}
                  <h3 className="font-bold text-navy text-lg mb-3">{option.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{option.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-7 h-7 text-gray-600" />
            </div>
            <h2 className="section-heading">Insurance Questions Answered</h2>
          </AnimateOnScroll>
          <div className="space-y-4">
            {insuranceFaqs.map((faq, i) => (
              <AnimateOnScroll key={i} delay={i * 0.05}>
                <div className="card">
                  <h3 className="font-bold text-navy mb-2">{faq.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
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
              Questions About Your Coverage?
            </h2>
            <p className="text-primary-100 mb-8">
              Our friendly team is happy to help you understand your benefits
              and figure out the most affordable path to care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${practiceInfo.phoneRaw}`} className="btn-white">
                <Phone className="w-4 h-4" />
                Call {practiceInfo.phone}
              </a>
              <Link
                href="/book"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Schedule Appointment
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
