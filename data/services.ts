export type ServiceCategory = "preventive" | "restorative" | "cosmetic";

export interface DentalService {
  id: string;
  name: string;
  category: ServiceCategory;
  icon: string;
  description: string;
}

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "preventive", label: "Preventive Care" },
  { id: "restorative", label: "Restorative Dentistry" },
  { id: "cosmetic", label: "Cosmetic Dentistry" },
];

export const services: DentalService[] = [
  // Preventive Care
  {
    id: "teeth-cleaning",
    name: "Teeth Cleaning",
    category: "preventive",
    icon: "Shield",
    description:
      "Professional dental cleanings remove plaque and tartar buildup that regular brushing misses. Our skilled hygienists keep your smile healthy while screening for early signs of disease.",
  },
  {
    id: "deep-cleaning",
    name: "Deep Cleaning",
    category: "preventive",
    icon: "Search",
    description:
      "Scaling and root planing targets bacteria below the gumline to treat and reverse early gum disease. This thorough procedure restores gum health and prevents progression to periodontitis.",
  },
  {
    id: "dental-exams",
    name: "Dental Exams",
    category: "preventive",
    icon: "ClipboardCheck",
    description:
      "Comprehensive oral exams evaluate your teeth, gums, bite, and jaw for any concerns. We use digital X-rays to catch hidden problems early, when treatment is simplest and most affordable.",
  },
  {
    id: "childrens-dentistry",
    name: "Children's Dentistry",
    category: "preventive",
    icon: "Smile",
    description:
      "We create positive, fun dental experiences for children of all ages. Our gentle approach builds lifelong healthy habits while making every visit feel safe and welcoming.",
  },
  {
    id: "dental-sealants",
    name: "Dental Sealants",
    category: "preventive",
    icon: "ShieldCheck",
    description:
      "Protective sealants are applied to the chewing surfaces of back teeth to prevent cavities. This quick, painless treatment is especially effective for children and cavity-prone adults.",
  },
  {
    id: "oral-hygiene",
    name: "Oral Hygiene Instruction",
    category: "preventive",
    icon: "Sparkles",
    description:
      "Personalized oral hygiene instruction teaches you the most effective brushing and flossing techniques. Our team helps you build a home care routine that keeps your smile healthy between visits.",
  },
  {
    id: "periodontal-maintenance",
    name: "Periodontal Maintenance",
    category: "preventive",
    icon: "Activity",
    description:
      "Ongoing periodontal maintenance keeps gum disease under control after active treatment. Regular visits every 3–4 months protect your gums and help preserve your natural teeth long-term.",
  },

  // Restorative Dentistry
  {
    id: "tooth-extractions",
    name: "Tooth Extractions",
    category: "restorative",
    icon: "Scissors",
    description:
      "When a tooth cannot be saved, our gentle extraction technique minimizes discomfort and promotes fast healing. We also discuss replacement options like implants to restore your complete smile.",
  },
  {
    id: "dental-fillings",
    name: "Dental Fillings",
    category: "restorative",
    icon: "Droplet",
    description:
      "Tooth-colored composite fillings restore decayed teeth with a natural appearance that blends seamlessly with your smile. Modern materials are durable, mercury-free, and designed to last for years.",
  },
  {
    id: "dental-crowns",
    name: "Dental Crowns",
    category: "restorative",
    icon: "Award",
    description:
      "Custom-crafted porcelain crowns cap damaged or weakened teeth to restore their full strength and aesthetics. Our crowns are color-matched to blend naturally with your surrounding teeth.",
  },
  {
    id: "dental-bridges",
    name: "Dental Bridges",
    category: "restorative",
    icon: "Link",
    description:
      "Fixed dental bridges replace one or more missing teeth by anchoring to adjacent healthy teeth. This permanent solution restores your bite, prevents shifting, and completes your smile.",
  },
  {
    id: "dental-implants",
    name: "Dental Implants",
    category: "restorative",
    icon: "Anchor",
    description:
      "Dental implants are the gold standard for tooth replacement — a titanium root fused to your jawbone topped with a lifelike crown. Implants look, feel, and function just like natural teeth.",
  },
  {
    id: "dentures",
    name: "Dentures",
    category: "restorative",
    icon: "Grid",
    description:
      "Full and partial dentures restore your smile and chewing ability when multiple teeth are missing. We craft custom-fitted dentures for maximum comfort and a natural, confident appearance.",
  },
  {
    id: "root-canal",
    name: "Root Canal Therapy",
    category: "restorative",
    icon: "Zap",
    description:
      "Root canal therapy relieves severe tooth pain by removing infected pulp and sealing the tooth. With modern techniques and anesthesia, the procedure is comfortable and saves your natural tooth.",
  },

  // Cosmetic Dentistry
  {
    id: "invisalign",
    name: "Invisalign",
    category: "cosmetic",
    icon: "Box",
    description:
      "Invisalign clear aligners straighten teeth discreetly without metal brackets or wires. Custom-made and removable, they fit seamlessly into your lifestyle while delivering a beautifully aligned smile.",
  },
  {
    id: "teeth-whitening",
    name: "Teeth Whitening",
    category: "cosmetic",
    icon: "Sun",
    description:
      "Professional teeth whitening delivers results far beyond over-the-counter products. Our in-office and take-home treatments safely brighten your smile by several shades in just one visit.",
  },
  {
    id: "porcelain-veneers",
    name: "Porcelain Veneers",
    category: "cosmetic",
    icon: "Layers",
    description:
      "Ultra-thin porcelain veneers bond to the front surface of teeth to correct chips, stains, gaps, and misalignment. They deliver a stunning smile transformation that looks completely natural.",
  },
  {
    id: "dental-bonding",
    name: "Dental Bonding",
    category: "cosmetic",
    icon: "PenTool",
    description:
      "Composite resin bonding repairs chipped, cracked, or discolored teeth quickly and affordably. Completed in a single appointment, bonding improves your smile with beautiful, natural-looking results.",
  },
  {
    id: "inlays-onlays",
    name: "Inlays & Onlays",
    category: "cosmetic",
    icon: "Puzzle",
    description:
      "Porcelain inlays and onlays restore moderately damaged back teeth with a custom-fitted, tooth-colored restoration. They offer greater coverage than fillings while preserving more natural tooth structure than crowns.",
  },
];

export const homePageServices = [
  {
    id: "preventive",
    title: "Preventive Care",
    description:
      "Keep your smile healthy with routine cleanings, exams, and X-rays. Prevention is always better — and less costly — than treatment.",
    icon: "ShieldCheck",
    href: "/services#preventive",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with whitening, veneers, Invisalign, and bonding. Look great and feel confident every time you smile.",
    icon: "Sparkles",
    href: "/services#cosmetic",
  },
  {
    id: "restorative",
    title: "Restorative Dentistry",
    description:
      "Repair and rebuild with fillings, crowns, implants, and dentures. We restore both function and beauty to damaged smiles.",
    icon: "Wrench",
    href: "/services#restorative",
  },
  {
    id: "emergency",
    title: "Emergency Dental",
    description:
      "Dental emergencies don't wait — neither do we. Call us for same-day appointments for pain, broken teeth, or lost restorations.",
    icon: "Zap",
    href: "/book",
  },
];
