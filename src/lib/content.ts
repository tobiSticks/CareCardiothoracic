export const site = {
  name: "Care Cardiothoracic & Multispecialty Hospital",
  shortName: "CCMH",
  phone: "+234 906 604 2720",
  phoneHref: "tel:+2349066042720",
  email: "carecardiothoracic@gmail.com",
  facebook: "#",
  twitter: "#",
  youtube: "#",
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "cardiothoracic-surgery",
    title: "Cardiothoracic Surgery",
    summary:
      "Surgical care for the heart, lungs, and chest cavity, from coronary disease to valve repair.",
    description:
      "Our cardiothoracic team treats conditions affecting the heart, lungs, and the rest of the chest cavity. We combine careful diagnosis with modern surgical technique, so patients get a clear plan and a steady hand at every stage of treatment.",
    highlights: [
      "Coronary artery disease & bypass care",
      "Heart valve repair and replacement",
      "Lung and chest wall surgery",
    ],
    image: "/images/cardiothoracic-surgery.png",
  },
  {
    slug: "general-surgery-oncology",
    title: "General Surgery & Surgical Oncology",
    summary:
      "Comprehensive surgical care across the body's organ systems, plus a dedicated cancer treatment track.",
    description:
      "Our general surgery service covers a wide range of conditions, while our surgical oncology track focuses specifically on cancer care — pairing tumor removal and lymph node dissection with chemotherapy and radiation where needed, so treatment is coordinated rather than fragmented.",
    highlights: [
      "Tumor removal & lymph node dissection",
      "Multidisciplinary cancer treatment planning",
      "Broad general surgical procedures",
    ],
    image: "/images/general-surgery.jpg",
  },
  {
    slug: "general-paediatrics",
    title: "General Paediatrics",
    summary:
      "Medical care for infants, children, and teens, including paediatric neurology support.",
    description:
      "From routine vaccinations and well-child visits to growth and developmental concerns, our paediatrics team looks after children at every stage. More complex cases, including paediatric neurology, are co-managed with the relevant specialists rather than referred elsewhere.",
    highlights: [
      "Vaccinations & well-child visits",
      "Growth & developmental screening",
      "Paediatric neurology co-management",
    ],
    image: "/images/pediatrics.jpg",
  },
  {
    slug: "maternal-care",
    title: "Maternal Care",
    summary:
      "Pregnancy care from the first trimester through delivery and postpartum recovery.",
    description:
      "We support expectant mothers before, during, and after childbirth — with regular prenatal check-ups, ultrasounds, and screenings, and a labour and delivery service that offers pain-management options and obstetric support when it's needed.",
    highlights: [
      "Prenatal check-ups & ultrasounds",
      "Labour & delivery with pain-management options",
      "Postpartum follow-up care",
    ],
    image: "/images/maternal-care.jpg",
  },
  {
    slug: "lactation-clinic",
    title: "Lactation Clinic",
    summary:
      "One-on-one breastfeeding support, from latching technique to milk supply concerns.",
    description:
      "Breastfeeding doesn't always come easily, and our certified lactation consultants are here for the parts that are hard to figure out alone — positioning, latching difficulties, and building or maintaining milk supply.",
    highlights: [
      "Certified lactation consultants",
      "Latching & positioning guidance",
      "Support for low milk supply",
    ],
    image: "/images/lactation-clinic.jpg",
  },
  {
    slug: "ent",
    title: "Ear, Nose & Throat (ENT)",
    summary:
      "Diagnosis and treatment of ear, nose, throat, head, and neck conditions.",
    description:
      "Our ENT service treats common and complex conditions alike — hearing loss, sinusitis, and tonsillitis through to surgical care such as tonsillectomy, adenoidectomy, and ear surgery — with the goal of getting patients back to normal as quickly as possible.",
    highlights: [
      "Hearing loss & sinus disorder care",
      "Tonsillectomy, adenoidectomy & ear surgery",
      "Head & neck condition management",
    ],
    image: "/images/ent-consultation.jpg",
  },
];

export const additionalServices = [
  {
    title: "Laboratory Services",
    description:
      "On-site diagnostic testing that supports faster, more accurate treatment decisions across every department.",
  },
  {
    title: "Community Engagement & Outreach",
    description:
      "Health education and screening programs that bring preventive care beyond our hospital walls.",
  },
];

export const values = [
  "Service to humanity",
  "Empathy",
  "Excellence",
  "Integrity",
  "Innovation",
  "Passion",
];

export const teamGroups = [
  {
    title: "Cardiologists & Surgeons",
    description:
      "Leading care for the heart, lungs, and chest, from preventive screening to complex surgery.",
  },
  {
    title: "Paediatricians & Paediatric Neurologists",
    description:
      "Looking after children's health and development, from infancy through the teenage years.",
  },
  {
    title: "Obstetricians & Lactation Consultants",
    description:
      "Supporting mothers through pregnancy, delivery, and the early months of feeding and recovery.",
  },
  {
    title: "ENT & General Surgery Specialists",
    description:
      "Treating everything from sinus and hearing conditions to oncology and broad general surgery.",
  },
];
