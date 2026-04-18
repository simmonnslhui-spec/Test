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
  email: string;
  hours: LocationHours;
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
    comingSoon: true,
  },
];
