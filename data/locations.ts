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
    name: "Lanham Smiles",
    address: "9500 Annapolis Road, Suite C6",
    city: "Lanham",
    state: "MD",
    zip: "20706",
    phone: "(301) 459-0914",
    email: "info@lanhamsmiles.com",
    hours: {
      Monday: "8:00 AM – 5:00 PM",
      Tuesday: "8:00 AM – 5:00 PM",
      Wednesday: "8:00 AM – 5:00 PM",
      Thursday: "8:00 AM – 5:00 PM",
      Friday: "8:00 AM – 4:00 PM",
      Saturday: "9:00 AM – 2:00 PM",
      Sunday: "Closed",
    },
    comingSoon: false,
  },
];

export const practiceInfo = {
  name: "Lanham Smiles Family Dentistry",
  shortName: "Lanham Smiles",
  tagline: "Comfortable, Family-Friendly Dental Care in Lanham, MD",
  address: "9500 Annapolis Road, Suite C6",
  city: "Lanham",
  state: "MD",
  zip: "20706",
  phone: "(301) 459-0914",
  phoneRaw: "3014590914",
  email: "info@lanhamsmiles.com",
  doctor: "Dr. Thao-Trang Nguyen, DMD",
  doctorShort: "Dr. Nguyen",
};
