import { DentalLocation } from "@/data/locations";

export function dentalClinicSchema(location: DentalLocation) {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness"],
    name: `Nguyen Dental Group — ${location.name}`,
    image: `https://nguyendentalgroup.com/images/office-${location.id}.jpg`,
    url: "https://nguyendentalgroup.com",
    telephone: location.comingSoon ? "+13014590914" : location.phone.replace(/[^0-9]/g, "").replace(/^/, "+1"),
    email: location.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.zip,
      addressCountry: "US",
    },
    geo: location.coordinates
      ? {
          "@type": "GeoCoordinates",
          latitude: location.coordinates.lat,
          longitude: location.coordinates.lng,
        }
      : undefined,
    openingHoursSpecification: location.comingSoon
      ? []
      : [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
            opens: "08:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Thursday"],
            opens: "08:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday"],
            opens: "08:00",
            closes: "16:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "09:00",
            closes: "14:00",
          },
        ],
    priceRange: "$$",
    servesCuisine: undefined,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "312",
      bestRating: "5",
    },
    medicalSpecialty: "Dentistry",
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nguyen Dental Group",
    url: "https://nguyendentalgroup.com",
    logo: "https://nguyendentalgroup.com/images/logo.png",
    description:
      "Maryland's premier family dental group with three convenient locations in Lanham, Clinton, and Oxen Hill. Comprehensive dental care including preventive, restorative, and cosmetic dentistry.",
    foundingDate: "2009",
    numberOfEmployees: "20",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+13014590914",
      contactType: "customer service",
      areaServed: "MD",
      availableLanguage: ["English", "Vietnamese"],
    },
    sameAs: [
      "https://www.facebook.com/nguyendentalgroup",
      "https://www.instagram.com/nguyendentalgroup",
    ],
  };
}

export function faqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function medicalProcedureSchema(
  name: string,
  description: string,
  bodyLocation: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    bodyLocation,
    procedureType: "https://schema.org/TherapeuticProcedure",
    preparation: "Please arrive 10 minutes early and bring your insurance card and photo ID.",
    followup: "Follow-up care instructions will be provided by your dentist.",
    howPerformed: "Performed by a licensed dentist at Nguyen Dental Group.",
  };
}
