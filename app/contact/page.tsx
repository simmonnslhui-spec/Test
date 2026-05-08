import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import { practiceInfo } from "@/data/locations";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Contact Us | Lanham Smiles Family Dentistry",
  description:
    "Contact Lanham Smiles Family Dentistry at (301) 459-0914. Located at 9500 Annapolis Road, Suite C6, Lanham, MD 20706. Schedule an appointment online or call us.",
};

const hours = [
  { day: "Monday", hours: "8:00 AM – 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM – 5:00 PM" },
  { day: "Friday", hours: "8:00 AM – 4:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Contact Us
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              We&apos;re Here to{" "}
              <span className="text-primary-300">Help</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mx-auto">
              Questions about your appointment, insurance, or a dental concern?
              Reach out — we respond quickly.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <AnimateOnScroll direction="left">
              <div className="space-y-6">
                {/* Quick contact */}
                <div className="card">
                  <h2 className="text-xl font-bold text-navy mb-5">Get in Touch</h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">Phone</p>
                        <a
                          href={`tel:${practiceInfo.phoneRaw}`}
                          className="text-primary-600 font-bold text-lg hover:text-primary-700 transition-colors"
                        >
                          {practiceInfo.phone}
                        </a>
                        <p className="text-gray-500 text-xs mt-0.5">
                          Click to call — available during office hours
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">Email</p>
                        <a
                          href={`mailto:${practiceInfo.email}`}
                          className="text-primary-600 hover:underline"
                        >
                          {practiceInfo.email}
                        </a>
                        <p className="text-gray-500 text-xs mt-0.5">
                          We respond within one business day
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">Address</p>
                        <p className="text-gray-700">
                          9500 Annapolis Road, Suite C6
                          <br />
                          Lanham, MD 20706
                        </p>
                        <a
                          href="https://maps.google.com/?q=9500+Annapolis+Road+Suite+C6+Lanham+MD+20706"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 text-sm font-semibold hover:underline mt-1 inline-block"
                        >
                          Get Directions →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="card">
                  <h2 className="text-xl font-bold text-navy mb-5 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary-600" />
                    Office Hours
                  </h2>
                  <div className="space-y-2">
                    {hours.map(({ day, hours: h }) => (
                      <div key={day} className="flex justify-between text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                        <span className="text-gray-500 font-medium w-28">{day}</span>
                        <span
                          className={`font-semibold ${
                            h === "Closed" ? "text-gray-400" : "text-gray-800"
                          }`}
                        >
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-primary-600 font-medium mt-4">
                    Saturday appointments available — perfect for busy families!
                  </p>
                </div>

                {/* CTA */}
                <div className="bg-primary-600 rounded-2xl p-6 text-white text-center">
                  <h3 className="font-bold text-lg mb-2">Ready to Book?</h3>
                  <p className="text-primary-100 text-sm mb-4">
                    Schedule online anytime — new patients always welcome.
                  </p>
                  <Link href="/book" className="btn-white text-sm">
                    <Calendar className="w-4 h-4" />
                    Schedule Appointment
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Map + contact form */}
            <AnimateOnScroll direction="right">
              <div className="space-y-6">
                {/* Map */}
                <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-72">
                  <iframe
                    src="https://maps.google.com/maps?q=9500+Annapolis+Road+Suite+C6+Lanham+MD+20706&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lanham Smiles location map"
                    aria-label="Map of Lanham Smiles at 9500 Annapolis Road, Lanham MD"
                  />
                </div>

                {/* Contact Form */}
                <div className="card">
                  <h2 className="text-xl font-bold text-navy mb-5">Send Us a Message</h2>
                  <form className="space-y-4" aria-label="Contact form">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="first-name"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          id="first-name"
                          name="first-name"
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-colors"
                          placeholder="Jane"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="last-name"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="last-name"
                          name="last-name"
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-colors"
                          placeholder="Smith"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-colors"
                        placeholder="jane@email.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-colors"
                        placeholder="(301) 555-0100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        How can we help?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-colors resize-none"
                        placeholder="Questions about insurance, services, or scheduling..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary w-full justify-center"
                    >
                      Send Message
                    </button>
                    <p className="text-xs text-gray-500 text-center">
                      For urgent matters, please call us directly at{" "}
                      <a
                        href={`tel:${practiceInfo.phoneRaw}`}
                        className="text-primary-600 font-medium"
                      >
                        {practiceInfo.phone}
                      </a>
                    </p>
                  </form>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
