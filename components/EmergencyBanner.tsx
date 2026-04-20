"use client";

import { useState } from "react";
import { X, Phone } from "lucide-react";

export default function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-red-600 text-white py-2.5 px-4 relative z-50" role="alert">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 pr-8">
        <span className="text-sm font-medium text-center">
          <strong>Dental Emergency?</strong>{" "}
          <span className="hidden sm:inline">
            Same-Day Appointments Available —{" "}
          </span>
          <a
            href="tel:3014590914"
            className="inline-flex items-center gap-1.5 font-bold underline underline-offset-2 hover:no-underline"
            aria-label="Call Nguyen Dental Group emergency line"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call Now: (301) 459-0914
          </a>
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss emergency banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-red-700 transition-colors"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
