export interface LocationHours {
  [day: string]: string;
}

export interface DentalLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  fax?: string;
  email: string;
  hours: LocationHours;
  coordinates?: { lat: number; lng: number };
  services?: string[];
  parking?: string;
  googleMapsUrl?: string;
  isActive?: boolean;
  comingSoon: boolean;
}

export const locations: DentalLocation[] = [
  {
    id: "lanham",
    name: "Lanham",
    address: "7500 Greenway Center Dr, Suite 150",
    city: "Lanham",
    state: "MD",
    zip: "20706",
    phone: "(301) 459-0914",
    fax: "(301) 459-0915",
    email: "lanham@nguyendentalgroup.com",
    hours: {
      Monday: "8:00 AM – 5:00 PM",
      Tuesday: "8:00 AM – 5:00 PM",
      Wednesday: "8:00 AM – 5:00 PM",
      Thursday: "8:00 AM – 7:00 PM",
      Friday: "8:00 AM – 4:00 PM",
      Saturday: "9:00 AM – 2:00 PM",
      Sunday: "Closed",
    },
    coordinates: { lat: 38.9408, lng: -76.8594 },
    services: [
      "Preventive Care",
      "Cosmetic Dentistry",
      "Restorative Dentistry",
      "Emergency Dental",
      "Invisalign",
      "Children's Dentistry",
    ],
    parking: "Free parking available in the Greenway Center lot. Handicap accessible entrance at the main lobby.",
    googleMapsUrl: "https://maps.google.com/?q=7500+Greenway+Center+Dr,+Lanham,+MD+20706",
    isActive: true,
    comingSoon: false,
  },
  {
    id: "clinton",
    name: "Clinton",
    address: "9100 Woodyard Rd, Suite 200",
    city: "Clinton",
    state: "MD",
    zip: "20735",
    phone: "(301) 868-2004",
    fax: "(301) 868-2005",
    email: "clinton@nguyendentalgroup.com",
    hours: {
      Monday: "8:00 AM – 5:00 PM",
      Tuesday: "8:00 AM – 5:00 PM",
      Wednesday: "8:00 AM – 5:00 PM",
      Thursday: "8:00 AM – 7:00 PM",
      Friday: "8:00 AM – 4:00 PM",
      Saturday: "9:00 AM – 2:00 PM",
      Sunday: "Closed",
    },
    coordinates: { lat: 38.7654, lng: -76.8574 },
    services: [
      "Preventive Care",
      "Cosmetic Dentistry",
      "Restorative Dentistry",
      "Emergency Dental",
      "Invisalign",
      "Children's Dentistry",
    ],
    parking: "Free parking available in the Woodyard Road Plaza. Accessible entrance on ground level.",
    googleMapsUrl: "https://maps.google.com/?q=9100+Woodyard+Rd,+Clinton,+MD+20735",
    isActive: true,
    comingSoon: false,
  },
  {
    id: "oxen-hill",
    name: "Oxen Hill",
    address: "6196 Oxon Hill Rd",
    city: "Oxen Hill",
    state: "MD",
    zip: "20745",
    phone: "Coming Soon",
    email: "info@nguyendentalgroup.com",
    hours: {
      Monday: "Coming Soon",
      Tuesday: "Coming Soon",
      Wednesday: "Coming Soon",
      Thursday: "Coming Soon",
      Friday: "Coming Soon",
      Saturday: "Coming Soon",
      Sunday: "Coming Soon",
    },
    coordinates: { lat: 38.8048, lng: -76.9897 },
    services: [
      "Preventive Care",
      "Cosmetic Dentistry",
      "Restorative Dentistry",
      "Emergency Dental",
    ],
    parking: "Details coming soon.",
    googleMapsUrl: "https://maps.google.com/?q=6196+Oxon+Hill+Rd,+Oxen+Hill,+MD+20745",
    isActive: false,
    comingSoon: true,
  },
];
