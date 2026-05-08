"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Phone,
  Shield,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { practiceInfo } from "@/data/locations";

const STEPS = ["Service", "Date & Time", "Your Info", "Confirmed"];

const SERVICE_CATEGORIES = [
  {
    id: "preventive",
    label: "Preventive Care",
    icon: Shield,
    color: "bg-blue-50 border-primary-200",
    activeColor: "bg-primary-600 border-primary-600",
    services: [
      "Routine Cleaning & Exam",
      "Deep Cleaning",
      "X-Rays",
      "Children's Exam",
      "Dental Sealants",
    ],
  },
  {
    id: "restorative",
    label: "Restorative",
    icon: Wrench,
    color: "bg-indigo-50 border-indigo-200",
    activeColor: "bg-indigo-600 border-indigo-600",
    services: [
      "Filling",
      "Crown",
      "Bridge",
      "Dental Implant",
      "Root Canal",
      "Extraction",
      "Dentures",
    ],
  },
  {
    id: "cosmetic",
    label: "Cosmetic",
    icon: Sparkles,
    color: "bg-purple-50 border-purple-200",
    activeColor: "bg-purple-600 border-purple-600",
    services: [
      "Teeth Whitening",
      "Veneers",
      "Invisalign Consultation",
      "Dental Bonding",
    ],
  },
  {
    id: "emergency",
    label: "Emergency",
    icon: Zap,
    color: "bg-red-50 border-red-200",
    activeColor: "bg-red-600 border-red-600",
    services: ["Tooth Pain", "Broken Tooth", "Lost Filling/Crown", "Swelling"],
  },
];

const generateTimeSlots = () => {
  const slots = [];
  for (let h = 8; h <= 16; h++) {
    slots.push(`${h < 10 ? "0" : ""}${h}:00 ${h < 12 ? "AM" : "PM"}`);
    if (h < 16) {
      const display = h === 11 ? "11:30 AM" : h === 12 ? "12:30 PM" : `${h < 10 ? "0" : ""}${h}:30 ${h < 12 ? "AM" : "PM"}`;
      slots.push(display);
    }
  }
  return slots.slice(0, 12);
};

const TIME_SLOTS = generateTimeSlots();

const getNextDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) {
      days.push(d);
    }
  }
  return days.slice(0, 10);
};

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    insurance: "",
    newPatient: true,
    notes: "",
  });

  const days = getNextDays();
  const selectedCategoryData = SERVICE_CATEGORIES.find(c => c.id === selectedCategory);

  const canProceed =
    (step === 0 && selectedCategory && selectedService) ||
    (step === 1 && selectedDate && selectedTime) ||
    (step === 2 && form.firstName && form.lastName && form.phone && form.email) ||
    step === 3;

  const handleNext = () => {
    if (canProceed && step < 3) setStep(s => s + 1);
  };

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <div className="bg-navy text-white py-10 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Schedule Your Appointment</h1>
          <p className="text-gray-300 text-sm">
            Lanham Smiles Family Dentistry · {practiceInfo.address} · {practiceInfo.phone}
          </p>
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    i < step
                      ? "bg-green-500 text-white"
                      : i === step
                      ? "bg-primary-400 text-white"
                      : "bg-white/20 text-gray-400"
                  }`}
                >
                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`text-xs hidden sm:block ${i === step ? "text-white font-semibold" : "text-gray-400"}`}>
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {/* Step 1: Service */}
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold text-navy mb-6">
                What brings you in?
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {SERVICE_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedService(null);
                    }}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      selectedCategory === cat.id
                        ? cat.activeColor + " text-white"
                        : cat.color + " hover:border-gray-300"
                    }`}
                  >
                    <cat.icon className={`w-5 h-5 ${selectedCategory === cat.id ? "text-white" : ""}`} />
                    <span className="font-semibold text-sm">{cat.label}</span>
                  </button>
                ))}
              </div>

              {selectedCategoryData && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h3 className="font-semibold text-navy mb-3 text-sm">Select specific service:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedCategoryData.services.map(service => (
                      <button
                        key={service}
                        onClick={() => setSelectedService(service)}
                        className={`text-sm text-left px-4 py-2.5 rounded-xl border transition-all ${
                          selectedService === service
                            ? "bg-primary-600 border-primary-600 text-white font-semibold"
                            : "bg-white border-gray-200 text-gray-700 hover:border-primary-300"
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold text-navy mb-6">
                Choose a date and time
              </h2>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-primary-600" />
                  <span className="font-semibold text-sm text-navy">Available Dates</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {days.map(day => (
                    <button
                      key={day.toISOString()}
                      onClick={() => setSelectedDate(day)}
                      className={`p-2 rounded-xl border text-center text-xs transition-all ${
                        selectedDate?.toDateString() === day.toDateString()
                          ? "bg-primary-600 border-primary-600 text-white font-bold"
                          : "bg-white border-gray-200 text-gray-700 hover:border-primary-300"
                      }`}
                    >
                      <div className="font-semibold">
                        {day.toLocaleDateString("en-US", { weekday: "short" })}
                      </div>
                      <div className="text-base font-bold">{day.getDate()}</div>
                      <div className="opacity-70">
                        {day.toLocaleDateString("en-US", { month: "short" })}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              {selectedDate && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-primary-600" />
                    <span className="font-semibold text-sm text-navy">Available Times</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {TIME_SLOTS.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 rounded-xl border text-sm transition-all ${
                          selectedTime === time
                            ? "bg-primary-600 border-primary-600 text-white font-bold"
                            : "bg-white border-gray-200 text-gray-700 hover:border-primary-300"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 3: Your Info */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold text-navy mb-6">
                Tell us about yourself
              </h2>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    placeholder="(301) 555-0100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    placeholder="jane@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Insurance Provider (optional)
                  </label>
                  <input
                    type="text"
                    value={form.insurance}
                    onChange={e => setForm(f => ({ ...f, insurance: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                    placeholder="Delta Dental, MetLife, None, etc."
                  />
                </div>
                <div>
                  <p className="block text-sm font-medium text-gray-700 mb-2">
                    Are you a new patient?
                  </p>
                  <div className="flex gap-3">
                    {["Yes", "No"].map(opt => (
                      <button
                        key={opt}
                        onClick={() => setForm(f => ({ ...f, newPatient: opt === "Yes" }))}
                        className={`px-5 py-2 rounded-xl border text-sm font-semibold transition-all ${
                          (opt === "Yes") === form.newPatient
                            ? "bg-primary-600 border-primary-600 text-white"
                            : "bg-white border-gray-200 text-gray-700"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Anything else we should know? (optional)
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none"
                    placeholder="Allergies, concerns, dental anxiety, etc."
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmed */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-3">
                Request Received!
              </h2>
              <p className="text-gray-600 mb-6 max-w-sm mx-auto">
                Thank you, {form.firstName}! Our team will call you at{" "}
                <strong>{form.phone}</strong> within one business day to confirm
                your appointment.
              </p>
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5 text-left max-w-sm mx-auto mb-8">
                <h3 className="font-bold text-navy mb-3 text-sm">Your Request Summary</h3>
                <div className="space-y-1.5 text-sm text-gray-700">
                  <div><span className="text-gray-500">Service:</span> {selectedService}</div>
                  <div>
                    <span className="text-gray-500">Date:</span>{" "}
                    {selectedDate?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                  </div>
                  <div><span className="text-gray-500">Time:</span> {selectedTime}</div>
                  <div><span className="text-gray-500">Location:</span> 9500 Annapolis Rd, Suite C6, Lanham MD</div>
                </div>
              </div>
              <div className="flex flex-col gap-3 items-center">
                <a
                  href={`tel:${practiceInfo.phoneRaw}`}
                  className="flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
                >
                  <Phone className="w-4 h-4" />
                  Questions? Call {practiceInfo.phone}
                </a>
                <p className="text-xs text-gray-400">
                  Need to reschedule? Just give us a call — we&apos;re happy to help.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {step < 3 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                step === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                canProceed
                  ? "bg-primary-600 text-white hover:bg-primary-700 shadow-sm"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {step === 2 ? "Submit Request" : "Continue"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Call alternative */}
        {step < 3 && (
          <p className="text-center text-sm text-gray-500 mt-6">
            Prefer to call?{" "}
            <a href={`tel:${practiceInfo.phoneRaw}`} className="text-primary-600 font-semibold hover:underline">
              {practiceInfo.phone}
            </a>{" "}
            · Mon–Sat during office hours
          </p>
        )}
      </div>
    </div>
  );
}
