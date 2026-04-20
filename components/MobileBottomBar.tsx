"use client";

import Link from "next/link";
import { Phone, Calendar, MessageSquare } from "lucide-react";

export default function MobileBottomBar() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-primary-600 text-white safe-bottom"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-3 divide-x divide-primary-500">
        <a
          href="tel:3014590914"
          className="flex flex-col items-center justify-center gap-1 py-3 hover:bg-primary-700 transition-colors active:bg-primary-800"
          aria-label="Call Nguyen Dental Group"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-semibold">Call</span>
        </a>

        <Link
          href="/book"
          className="flex flex-col items-center justify-center gap-1 py-3 hover:bg-primary-700 transition-colors active:bg-primary-800"
          aria-label="Book an appointment"
        >
          <Calendar className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-semibold">Book</span>
        </Link>

        <a
          href="sms:3014590914"
          className="flex flex-col items-center justify-center gap-1 py-3 hover:bg-primary-700 transition-colors active:bg-primary-800"
          aria-label="Text Nguyen Dental Group"
        >
          <MessageSquare className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-semibold">Text</span>
        </a>
      </div>
    </nav>
  );
}
