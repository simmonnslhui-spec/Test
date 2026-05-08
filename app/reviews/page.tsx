import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Star } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Patient Reviews | Lanham Smiles Family Dentistry",
  description:
    "Read what Lanham families say about Dr. Nguyen and Lanham Smiles. Hundreds of five-star reviews. See why we're Lanham's most trusted family dentist.",
};

const allReviews = [
  {
    name: "Angela M.",
    rating: 5,
    date: "March 2025",
    text: "Dr. Nguyen is absolutely amazing. I've had dental anxiety my whole life and she made me feel completely at ease. The entire staff is warm and professional. I actually look forward to my appointments now! I've already referred my sister and two coworkers.",
  },
  {
    name: "Marcus T.",
    rating: 5,
    date: "February 2025",
    text: "Best dental experience I've ever had in Prince George's County. They got me in same-day for a broken tooth, handled my insurance smoothly, and had me taken care of in under two hours. Can't say enough good things.",
  },
  {
    name: "Keisha W.",
    rating: 5,
    date: "January 2025",
    text: "I brought my whole family here and none of us have looked back. My kids — ages 4 and 7 — both love going to the dentist now. The staff makes it fun, not scary. Modern equipment and genuinely caring people.",
  },
  {
    name: "David R.",
    rating: 5,
    date: "March 2025",
    text: "Had Invisalign done here and the results are incredible. Dr. Nguyen walked me through every step, answered every question, and the treatment actually finished ahead of schedule. My smile has completely transformed.",
  },
  {
    name: "Priya S.",
    rating: 5,
    date: "December 2024",
    text: "After years of dental avoidance, I finally went in for a cleaning and left feeling hopeful, not ashamed. The team is non-judgmental and kind. Dr. Nguyen is brilliant and patient. I've already booked my next visit.",
  },
  {
    name: "Jerome B.",
    rating: 5,
    date: "February 2025",
    text: "Convenient on Annapolis Road, easy parking, and a staff that actually remembers who you are. Dr. Nguyen takes time to explain everything and never makes you feel rushed. Top-tier dental care in Lanham.",
  },
  {
    name: "Tamara L.",
    rating: 5,
    date: "November 2024",
    text: "I was nervous about getting a crown but the whole process was smooth and painless. They made sure I was comfortable the whole way through. The office is clean, modern, and welcoming. Highly recommend.",
  },
  {
    name: "Michael J.",
    rating: 5,
    date: "January 2025",
    text: "Got my teeth whitened here and the difference is remarkable. The procedure was comfortable and the results exceeded my expectations. I keep getting compliments on my smile. Worth every penny.",
  },
  {
    name: "Destiny P.",
    rating: 5,
    date: "October 2024",
    text: "I brought my 3-year-old for her first dental visit and Dr. Nguyen was incredible with her. She was patient, playful, and had my daughter laughing by the end of it. Zero tears. Amazing experience.",
  },
  {
    name: "Carlos M.",
    rating: 5,
    date: "March 2025",
    text: "I had a dental emergency on a Friday afternoon and they got me in within two hours. The pain was gone by that evening. I've been a patient ever since. Thank you for always being there.",
  },
  {
    name: "Rachel F.",
    rating: 5,
    date: "February 2025",
    text: "The administrative staff is as exceptional as the clinical team. Insurance was handled without me lifting a finger, billing was clear and honest, and everyone greets you by name. This is how a dental office should run.",
  },
  {
    name: "Anthony K.",
    rating: 5,
    date: "January 2025",
    text: "Excellent care all around. Dr. Nguyen is knowledgeable, calm, and thorough. I've had bad dental experiences before but Lanham Smiles has completely changed how I think about going to the dentist.",
  },
];

export default function ReviewsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <p className="text-primary-300 font-semibold text-sm uppercase tracking-wide mb-3">
              Patient Reviews
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5">
              Trusted by{" "}
              <span className="text-primary-300">Lanham Families</span>
            </h1>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className="w-7 h-7 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-gray-300 text-lg max-w-xl mx-auto">
              4.9 out of 5 stars · 200+ Google Reviews. Hear what our
              patients have to say.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: "4.9/5", label: "Average Rating" },
              { stat: "200+", label: "Google Reviews" },
              { stat: "98%", label: "Would Recommend" },
              { stat: "#1", label: "Family Dentist · Lanham" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-primary-600">{stat}</div>
                <div className="text-gray-600 text-sm font-medium mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.map((review, i) => (
              <AnimateOnScroll key={review.name} delay={Math.min(i * 0.04, 0.4)}>
                <div className="card h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                    <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-primary-700 font-bold text-sm">
                        {review.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-navy text-sm">{review.name}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        Lanham, MD
                      </div>
                    </div>
                    <div className="ml-auto">
                      <svg className="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972-3.332 0-6.033-2.701-6.033-6.032s2.701-6.032 6.033-6.032c1.498 0 2.866.549 3.921 1.453l2.814-2.814C17.503 2.988 15.139 2 12.545 2 7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a review + book CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-white mb-4">
              Love Your Smile at Lanham Smiles?
            </h2>
            <p className="text-primary-100 mb-8">
              We&apos;d be honored if you shared your experience. Your review
              helps other Lanham families find the care they deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book" className="btn-white">
                <Calendar className="w-4 h-4" />
                Book an Appointment
              </Link>
              <a
                href="https://g.page/r/lanhamsmiles/review"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4 fill-white" />
                Leave a Google Review
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
