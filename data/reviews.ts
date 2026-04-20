export interface Review {
  id: string;
  name: string;
  location: string;
  date: string;
  rating: number;
  text: string;
  procedure: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Angela M.",
    location: "Lanham",
    date: "March 2025",
    rating: 5,
    text: "Dr. Nguyen is absolutely amazing. I've had dental anxiety my whole life and she made me feel so comfortable. The entire staff is warm and professional. I actually look forward to my appointments now!",
    procedure: "Routine Cleaning",
  },
  {
    id: "2",
    name: "Marcus T.",
    location: "Clinton",
    date: "February 2025",
    rating: 5,
    text: "Best dental experience I've had in Prince George's County. They got me in same-day for a broken crown and had it replaced within the week. The front desk staff was so helpful with my insurance too.",
    procedure: "Emergency / Crown",
  },
  {
    id: "3",
    name: "Keisha W.",
    location: "Lanham",
    date: "January 2025",
    rating: 5,
    text: "I brought my whole family here after a friend's recommendation and none of us have looked back. My kids actually ask when their next dentist appointment is! Clean office, modern equipment, and genuinely caring staff.",
    procedure: "Family Dentistry",
  },
  {
    id: "4",
    name: "David R.",
    location: "Clinton",
    date: "March 2025",
    rating: 5,
    text: "Had Invisalign done here and the results are incredible. Dr. Nguyen walked me through every step and the treatment finished ahead of schedule. My smile has completely transformed.",
    procedure: "Invisalign",
  },
  {
    id: "5",
    name: "Priya S.",
    location: "Lanham",
    date: "February 2025",
    rating: 5,
    text: "Nguyen Dental Group restored my confidence. After years of avoiding the dentist, I came in for a cleaning and ended up getting veneers. Worth every penny — they look completely natural and I can't stop smiling.",
    procedure: "Porcelain Veneers",
  },
  {
    id: "6",
    name: "Jerome B.",
    location: "Clinton",
    date: "January 2025",
    rating: 5,
    text: "Called at 9 AM with severe tooth pain and was seen by noon. They took X-rays, diagnosed a cracked molar, and started the root canal that same day. The relief was immediate. Outstanding emergency care.",
    procedure: "Emergency / Root Canal",
  },
];
