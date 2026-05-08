import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  Heart,
  Phone,
  Shield,
  Smile,
} from "lucide-react";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "New Patients | What to Expect at Your First Visit",
  description:
    "Welcome to Lanham Smiles! Everything new patients need to know — forms, insurance, financing, and what to expect at your first appointment with Dr. Nguyen.",
};

const steps = [
  {
    icon: Phone,
    title: "Call or Book Online",
    description:
      "Call us at (301) 459-0914 or schedule online at any time. Our team will confirm your appointment and answer any questions right away.",
  },
  {
    icon: FileText,
    title: "Complete Your Forms",
    description:
      "Download and fill out new patient paperwork before your visit. You can also arrive 15 minutes early to complete forms at the office.",
  },
  {
    icon: Shield,
    title: "We Verify Your Insurance",
    description:
      "Our team will check your benefits before your appointment and explain exactly what's covered — so there are no surprises on your visit.",
  },
  {
    icon: Smile,
    title: "Your First Appointment",
    description:
      "Dr. Nguyen will conduct a thorough exam, take any needed X-rays, discuss your dental health, and create a personalized plan together with you.",
  },
];

const faqs = [
  {
    q: "Do I need insurance to be seen?",
    a: "No. We welcome patients with or without insurance. We offer flexible payment options and financing through CareCredit to make care accessible for everyone.",
  },
  {
    q: "What should I bring to my first appointment?",
    a: "Please bring a valid photo ID, your insurance card (if applicable), and any completed new patient forms. If you have recent dental X-rays from a prior dentist, bring those too!",
  },
  {
    q: "How early should I arrive?",
    a: "If you haven't filled out paperwork in advance, please arrive 15 minutes early. If your forms are complete, arriving right on time is perfect.",
  },
  {
    q: "Do you see children?",
    a: "Absolutely — we love treating the whole family. We recommend a child's first dental visit around age one, or when their first tooth appears.",
  },
  {
    q: "What if I have dental anxiety?",
    a: "You're not alone — many of our patients feel anxious at first. Dr. Nguyen is known for her calm, gentle approach. Please tell us about any fears and we'll do everything to make your visit comfortable.",
  },
  {
    q: "What if I haven't been to the dentist in years?",
    a: "No judgment — ever. We see patients who haven't had care in a long time, and we focus on where you're going, not where you've been.",
  },
];

export default function NewPatientsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              New Patients
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Welcome to{" "}
              <span className="text-primary-300">Lanham Smiles</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We&apos;re so glad you&apos;re here. New patients are always
              welcome — here&apos;s everything you need to know before your
              first visit.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* What to Expect Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">Your First Visit, Step by Step</h2>
            <p className="section-subheading mx-auto">
              Getting started is simple. Here&apos;s exactly what happens from the
              moment you call to the moment you leave smiling.
            </p>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.title} delay={i * 0.1}>
                <div className="card h-full text-center">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div className="inline-flex items-center justify-center w-7 h-7 bg-primary-600 text-white rounded-full text-sm font-bold mb-3">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Forms Download */}
      <section className="py-20 bg-primary-50 border-y border-primary-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <FileText className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="section-heading mb-4">New Patient Forms</h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Save time on the day of your appointment by downloading and
              completing your new patient paperwork in advance. Print and bring
              the completed forms with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/patient-forms" className="btn-primary">
                <FileText className="w-4 h-4" />
                Download Patient Forms
              </Link>
              <a href={`tel:${practiceInfo.phoneRaw}`} className="btn-outline">
                <Phone className="w-4 h-4" />
                Questions? Call Us
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Insurance & Financing Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <AnimateOnScroll direction="left">
              <div className="card border-primary-100 h-full">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-navy text-xl mb-3">
                  Insurance We Accept
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  We accept most major PPO dental insurance plans, including Delta
                  Dental, MetLife, Cigna, Aetna, United Healthcare, Blue Cross Blue
                  Shield, and Maryland Healthy Smiles. We&apos;ll verify your benefits
                  before your appointment.
                </p>
                <ul className="space-y-1.5 mb-5">
                  {["Delta Dental", "MetLife", "Cigna", "Aetna", "Maryland Healthy Smiles", "United Healthcare", "Blue Cross Blue Shield"].map(plan => (
                    <li key={plan} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0" />
                      {plan}
                    </li>
                  ))}
                </ul>
                <Link href="/insurance" className="btn-primary text-sm">
                  Insurance Details
                </Link>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="card border-blue-100 h-full">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-navy text-xl mb-3">
                  Flexible Payment Options
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  We believe cost should never stand between you and a healthy smile.
                  We offer flexible payment plans and financing through CareCredit —
                  often with low- or no-interest options.
                </p>
                <ul className="space-y-1.5 mb-5">
                  {[
                    "CareCredit financing available",
                    "In-office payment plans",
                    "All major credit cards accepted",
                    "Transparent cost estimates upfront",
                  ].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/insurance" className="btn-outline text-sm">
                  Financing Options
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <p className="section-subheading mx-auto">
              Common questions from patients just like you.
            </p>
          </AnimateOnScroll>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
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

      {/* Our Promise */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <Heart className="w-10 h-10 text-primary-300 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Our Promise to Every New Patient
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              You will never be judged, rushed, or pressured. We will listen,
              explain, and work with your needs. Your comfort comes first —
              always.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book" className="btn-primary">
                <Calendar className="w-4 h-4" />
                Book Your First Visit
              </Link>
              <a
                href={`tel:${practiceInfo.phoneRaw}`}
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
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
