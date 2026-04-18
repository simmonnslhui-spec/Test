"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Shield,
  Sparkles,
  Wrench,
  Zap,
  Check,
  AlertCircle,
} from "lucide-react";

const STEPS = [
  "Location",
  "Service",
  "Date",
  "Time",
  "Your Info",
  "Confirmed",
];

const LOCATIONS = [
  {
    id: "lanham",
    name: "Lanham",
    address: "7500 Greenway Center Dr, Suite 150",
    city: "Lanham, MD 20706",
    phone: "(301) 459-0914",
  },
  {
    id: "clinton",
    name: "Clinton",
    address: "9100 Woodyard Rd, Suite 200",
    city: "Clinton, MD 20735",
    phone: "(301) 868-2004",
  },
];

const SERVICE_CATEGORIES = [
  {
    id: "preventive",
    label: "Preventive Care",
    icon: Shield,
    color: "bg-teal-50 border-primary-200",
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
    color: "bg-blue-50 border-blue-200",
    activeColor: "bg-blue-600 border-blue-600",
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

const INSURANCE_OPTIONS = [
  "MetLife",
  "Delta Dental",
  "United Healthcare",
  "Blue Cross Blue Shield",
  "Aetna",
  "Cigna",
  "CareCredit",
  "No Insurance / Self-Pay",
  "Other",
];

function generateDates() {
  const dates = [];
  const today = new Date();
  const unavailableDays = [0, 6]; // disable Sundays

  for (let i = 1; i <= 20; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (!unavailableDays.includes(d.getDay())) {
      const iso = d.toISOString().split("T")[0];
      const isGrey =
        [3, 7, 12, 16].includes(i) || d.getDay() === 6;
      dates.push({
        date: iso,
        label: d.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        full: isGrey,
      });
    }
    if (dates.length >= 14) break;
  }
  return dates;
}

const TIME_SLOTS = {
  morning: [
    { time: "8:00 AM", full: false },
    { time: "8:30 AM", full: true },
    { time: "9:00 AM", full: false },
    { time: "9:30 AM", full: false },
    { time: "10:00 AM", full: true },
    { time: "10:30 AM", full: false },
    { time: "11:00 AM", full: false },
    { time: "11:30 AM", full: true },
  ],
  afternoon: [
    { time: "1:00 PM", full: false },
    { time: "1:30 PM", full: false },
    { time: "2:00 PM", full: true },
    { time: "2:30 PM", full: false },
    { time: "3:00 PM", full: false },
    { time: "3:30 PM", full: true },
    { time: "4:00 PM", full: false },
    { time: "4:30 PM", full: false },
  ],
};

interface FormData {
  location: string;
  serviceCategory: string;
  service: string;
  date: string;
  dateLabel: string;
  time: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  insurance: string;
  patientType: "new" | "existing";
  notes: string;
}

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    location: "",
    serviceCategory: "",
    service: "",
    date: "",
    dateLabel: "",
    time: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    insurance: "",
    patientType: "new",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const dates = generateDates();

  const selectedCategory = SERVICE_CATEGORIES.find(
    (c) => c.id === form.serviceCategory
  );

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validateStep(): boolean {
    const newErrors: Partial<FormData> = {};
    if (step === 0 && !form.location) newErrors.location = "required";
    if (step === 1 && !form.serviceCategory)
      newErrors.serviceCategory = "required";
    if (step === 2 && !form.date) newErrors.date = "required";
    if (step === 3 && !form.time) newErrors.time = "required";
    if (step === 4) {
      if (!form.firstName) newErrors.firstName = "required";
      if (!form.lastName) newErrors.lastName = "required";
      if (!form.phone) newErrors.phone = "required";
      if (!form.email || !form.email.includes("@"))
        newErrors.email = "required";
      if (!form.insurance) newErrors.insurance = "required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function next() {
    if (validateStep()) setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  const progress = (step / (STEPS.length - 1)) * 100;

  const selectedLoc = LOCATIONS.find((l) => l.id === form.location);

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Page Header */}
      <div className="bg-navy text-white py-10">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">Book an Appointment</h1>
          <p className="text-gray-300 text-sm">
            Nguyen Dental Group · Lanham &amp; Clinton, MD
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Progress Steps */}
        {step < STEPS.length - 1 && (
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {STEPS.slice(0, -1).map((label, i) => (
                <div
                  key={label}
                  className={`text-xs font-medium transition-colors ${
                    i <= step ? "text-primary-600" : "text-gray-300"
                  }`}
                >
                  {i < step ? (
                    <Check className="w-4 h-4 text-primary-600 mx-auto" />
                  ) : (
                    <span className="hidden sm:block">{label}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary-600 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-xs text-gray-400">
                Step {step + 1} of {STEPS.length - 1}
              </span>
              <span className="text-xs text-primary-600 font-medium">
                {STEPS[step]}
              </span>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 0: Location */}
            {step === 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Select a Location
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Choose the office most convenient for you.
                </p>
                <div className="space-y-3">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => update("location", loc.id)}
                      className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                        form.location === loc.id
                          ? "border-primary-600 bg-primary-50"
                          : "border-gray-100 hover:border-primary-200 bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            form.location === loc.id
                              ? "bg-primary-600"
                              : "bg-white border border-gray-200"
                          }`}
                        >
                          <MapPin
                            className={`w-5 h-5 ${
                              form.location === loc.id
                                ? "text-white"
                                : "text-gray-400"
                            }`}
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-navy">
                            {loc.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {loc.address}
                          </p>
                          <p className="text-sm text-gray-500">{loc.city}</p>
                        </div>
                        {form.location === loc.id && (
                          <CheckCircle2 className="w-5 h-5 text-primary-600 ml-auto shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                {errors.location && (
                  <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Please select a location
                  </p>
                )}
              </div>
            )}

            {/* Step 1: Service Category */}
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-navy mb-2">
                  What brings you in?
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Select a service category, then choose the specific service.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        update("serviceCategory", cat.id);
                        update("service", "");
                      }}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        form.serviceCategory === cat.id
                          ? `${cat.activeColor} text-white`
                          : `${cat.color} hover:opacity-80`
                      }`}
                    >
                      <cat.icon
                        className={`w-6 h-6 mb-2 ${
                          form.serviceCategory === cat.id
                            ? "text-white"
                            : "text-gray-600"
                        }`}
                      />
                      <p
                        className={`font-semibold text-sm ${
                          form.serviceCategory === cat.id
                            ? "text-white"
                            : "text-gray-800"
                        }`}
                      >
                        {cat.label}
                      </p>
                    </button>
                  ))}
                </div>

                {selectedCategory && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-3">
                      Select specific service:
                    </p>
                    <div className="space-y-2">
                      {selectedCategory.services.map((svc) => (
                        <button
                          key={svc}
                          onClick={() => update("service", svc)}
                          className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm font-medium ${
                            form.service === svc
                              ? "bg-primary-50 border-primary-300 text-primary-700"
                              : "bg-gray-50 border-gray-100 text-gray-700 hover:border-gray-200"
                          }`}
                        >
                          {svc}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {errors.serviceCategory && (
                  <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Please select a service
                  </p>
                )}
              </div>
            )}

            {/* Step 2: Date */}
            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Choose a Date
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Available appointments for the next two weeks. Greyed dates
                  are fully booked.
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {dates.map((d) => (
                    <button
                      key={d.date}
                      onClick={() => {
                        if (!d.full) {
                          update("date", d.date);
                          update("dateLabel", d.label);
                          update("time", "");
                        }
                      }}
                      disabled={d.full}
                      className={`p-3 rounded-xl border text-center text-sm transition-all ${
                        d.full
                          ? "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                          : form.date === d.date
                            ? "bg-primary-600 border-primary-600 text-white font-semibold shadow-sm"
                            : "bg-white border-gray-100 text-gray-700 hover:border-primary-300 cursor-pointer"
                      }`}
                    >
                      <div className="font-medium">{d.label.split(",")[0]}</div>
                      <div className="text-xs mt-0.5 opacity-80">
                        {d.label.split(",")[1]?.trim()}
                      </div>
                      {d.full && (
                        <div className="text-xs text-gray-300 mt-1">Full</div>
                      )}
                    </button>
                  ))}
                </div>
                {errors.date && (
                  <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Please select a date
                  </p>
                )}
              </div>
            )}

            {/* Step 3: Time */}
            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-navy mb-1">
                  Pick a Time
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  {form.dateLabel} — Available time slots at {selectedLoc?.name}
                </p>

                {(["morning", "afternoon"] as const).map((period) => (
                  <div key={period} className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-primary-600" />
                      <h3 className="font-semibold text-gray-700 text-sm capitalize">
                        {period}
                      </h3>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS[period].map((slot) => (
                        <button
                          key={slot.time}
                          onClick={() =>
                            !slot.full && update("time", slot.time)
                          }
                          disabled={slot.full}
                          className={`py-2.5 px-2 rounded-lg border text-sm font-medium transition-all ${
                            slot.full
                              ? "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed line-through"
                              : form.time === slot.time
                                ? "bg-primary-600 border-primary-600 text-white shadow-sm"
                                : "bg-white border-gray-100 text-gray-700 hover:border-primary-300 cursor-pointer"
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {errors.time && (
                  <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Please select a time
                  </p>
                )}
              </div>
            )}

            {/* Step 4: Patient Info */}
            {step === 4 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Your Information
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  We use this to confirm your appointment and send reminders.
                </p>

                {/* Patient type */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Are you a new or existing patient?
                  </label>
                  <div className="flex gap-3">
                    {(["new", "existing"] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => update("patientType", type)}
                        className={`flex-1 py-2.5 rounded-lg border font-medium text-sm transition-all ${
                          form.patientType === type
                            ? "bg-primary-600 border-primary-600 text-white"
                            : "bg-gray-50 border-gray-100 text-gray-700 hover:border-primary-200"
                        }`}
                      >
                        {type === "new" ? "New Patient" : "Existing Patient"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      First Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-primary-200 ${
                          errors.firstName
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 focus:border-primary-400"
                        }`}
                        placeholder="First name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-primary-200 ${
                        errors.lastName
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200 focus:border-primary-400"
                      }`}
                      placeholder="Last name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-primary-200 ${
                          errors.phone
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 focus:border-primary-400"
                        }`}
                        placeholder="(301) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-primary-200 ${
                          errors.email
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 focus:border-primary-400"
                        }`}
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Insurance Provider *
                    </label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        value={form.insurance}
                        onChange={(e) => update("insurance", e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-primary-200 appearance-none bg-white ${
                          errors.insurance
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 focus:border-primary-400"
                        }`}
                      >
                        <option value="">Select your insurance...</option>
                        {INSURANCE_OPTIONS.map((ins) => (
                          <option key={ins} value={ins}>
                            {ins}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Additional Notes{" "}
                      <span className="text-gray-400 font-normal">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400 resize-none"
                      placeholder="Any concerns, special needs, or questions for the team..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Confirmation */}
            {step === 5 && (
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.1,
                  }}
                  className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-navy mb-2">
                  Appointment Requested!
                </h2>
                <p className="text-gray-600 mb-8">
                  Thank you, {form.firstName}! We&apos;ve received your request
                  and will confirm within 1 business hour. A confirmation will
                  be sent to{" "}
                  <span className="font-semibold text-navy">{form.email}</span>.
                </p>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left mb-8">
                  <h3 className="font-bold text-navy mb-4 text-lg">
                    Appointment Summary
                  </h3>
                  <div className="space-y-3 text-sm">
                    {[
                      {
                        icon: MapPin,
                        label: "Location",
                        value: `${selectedLoc?.name} — ${selectedLoc?.address}`,
                      },
                      {
                        icon: CheckCircle2,
                        label: "Service",
                        value: form.service || form.serviceCategory,
                      },
                      {
                        icon: Calendar,
                        label: "Date",
                        value: form.dateLabel,
                      },
                      {
                        icon: Clock,
                        label: "Time",
                        value: form.time,
                      },
                      {
                        icon: User,
                        label: "Patient",
                        value: `${form.firstName} ${form.lastName} · ${
                          form.patientType === "new"
                            ? "New Patient"
                            : "Existing Patient"
                        }`,
                      },
                      {
                        icon: Shield,
                        label: "Insurance",
                        value: form.insurance,
                      },
                    ].map(({ icon: Icon, label, value }) => (
                      <div
                        key={label}
                        className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0"
                      >
                        <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">{label}</p>
                          <p className="text-gray-800 font-medium">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 text-left mb-6">
                  <p className="text-primary-800 text-sm font-medium mb-1">
                    What happens next?
                  </p>
                  <ul className="text-primary-700 text-sm space-y-1">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      Our team will call to confirm your appointment
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      You&apos;ll receive an email confirmation with directions
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      New patients: bring your insurance card and a photo ID
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${selectedLoc?.phone?.replace(/[^0-9]/g, "")}`}
                    className="btn-outline flex-1 justify-center"
                  >
                    <Phone className="w-4 h-4" />
                    Call {selectedLoc?.name}
                  </a>
                  <button
                    onClick={() => {
                      setStep(0);
                      setForm({
                        location: "",
                        serviceCategory: "",
                        service: "",
                        date: "",
                        dateLabel: "",
                        time: "",
                        firstName: "",
                        lastName: "",
                        phone: "",
                        email: "",
                        insurance: "",
                        patientType: "new",
                        notes: "",
                      });
                    }}
                    className="btn-primary flex-1 justify-center"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Another
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {step < STEPS.length - 1 && (
          <div className="flex justify-between mt-6">
            <button
              onClick={back}
              disabled={step === 0}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm transition-all ${
                step === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <button onClick={next} className="btn-primary text-sm py-3 px-8">
              {step === 4 ? "Request Appointment" : "Continue"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
