export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  connector?: {
    src: string;
    width: number;
    height: number;
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceShowcaseItem {
  id: string;
  numberLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  highlights: string[];
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
}

export interface ExpertiseItem {
  id: string;
  serviceId: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactDetailItem {
  id: string;
  label: string;
  value: string;
  secondaryValue?: string;
  href?: string;
  icon: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO_HIGHLIGHTS: string[] = [
  "Interactive 3D Virtual Tours",
  "Centralized Project Records",
  "Secure Client Portal Access",
];

export const INTRO_STATS = [
  {
    value: "24/7",
    label: "Portal availability",
  },
  {
    value: "100%",
    label: "Remote accessibility",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "3d-construction-scanning",
    title: "3D Construction Scanning",
    description:
      "Create detailed digital construction site scans using advanced technology.",
    image: "/images/service-scanning.png",
    imageAlt: "3D laser scanner mounted on a tripod inside a timber-framed construction site",
    summary:
      "High-resolution terrestrial LiDAR and panoramic capture across active jobsites so stakeholders can inspect spaces remotely with millimeter-level confidence.",
    deliverables: [
      "Interactive 3D walkthroughs & dollhouse views",
      "High-density point clouds & panoramic imagery",
      "Pre-pour, MEP rough-in, and closeout captures",
    ],
  },
  {
    id: "digital-documentation",
    title: "Digital Documentation",
    description:
      "Organize floor plans, field notes, and visual records into one searchable hub.",
    image: "/images/service-documentation.png",
    imageAlt: "Tablet displaying architectural blueprints beside physical drawings and pens",
    summary:
      "Structured digital records that connect annotated drawings, site photos, and milestone captures in a single organized repository.",
    deliverables: [
      "Sheet-linked site photography and field tags",
      "As-built visual archives for project handover",
      "Exportable inspection & milestone packages",
    ],
  },
  {
    id: "construction-measurements",
    title: "Construction Measurements",
    description:
      "Verify dimensions, clearances, and structural alignments directly from site scans.",
    image: "/images/service-measurements.png",
    imageAlt: "3D scanning equipment capturing structural measurements inside an industrial building",
    summary:
      "Take accurate remote measurements across beams, slabs, and MEP runs without delaying field crews or revisiting the jobsite.",
    deliverables: [
      "Remote point-to-point & elevation measurements",
      "Clearance and opening verification checks",
      "CAD/BIM comparison-ready reference geometry",
    ],
  },
  {
    id: "progress-documentation",
    title: "Progress Documentation",
    description:
      "Track construction phases over time with dated visual milestones and portal updates.",
    image: "/images/service-progress.png",
    imageAlt: "Multi-story concrete construction site with tower cranes documenting build progress",
    summary:
      "Consistent time-stamped visual documentation across every build phase so owners, PMs, and trade partners stay aligned on schedule and quality.",
    deliverables: [
      "Scheduled weekly or milestone-based site captures",
      "Side-by-side phase progression comparisons",
      "Stakeholder-ready visual reporting links",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "site-scanning",
    title: "Site Scanning",
    description:
      "Capture the physical construction environment with advanced 3D scanning technology.",
    icon: "/icons/scan.svg",
    iconWidth: 24,
    iconHeight: 24,
    connector: {
      src: "/icons/step-line-1.svg",
      width: 349,
      height: 11,
    },
  },
  {
    id: "data-processing",
    title: "Data Processing",
    description:
      "Convert captured information into structured, accurate digital records.",
    icon: "/icons/data-warehouse.svg",
    iconWidth: 18,
    iconHeight: 20,
    connector: {
      src: "/icons/step-line-2.svg",
      width: 353,
      height: 11,
    },
  },
  {
    id: "documentation",
    title: "Documentation",
    description:
      "Organize scans, measurements, photos, and project files in one system.",
    icon: "/icons/folder-open.svg",
    iconWidth: 24,
    iconHeight: 24,
    connector: {
      src: "/icons/step-line-3.svg",
      width: 351,
      height: 11,
    },
  },
  {
    id: "client-access",
    title: "Client Access",
    description:
      "Provide secure online access to your project information, anytime.",
    icon: "/icons/lock.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
];

export const WHY_FEATURES: FeatureItem[] = [
  {
    id: "detailed-documentation",
    title: "Detailed Digital Documentation",
    description:
      "Every scan, file, and record is captured with precision and organized for daily use.",
    icon: "/icons/document-folder.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    id: "interactive-visualization",
    title: "Interactive 3D Site Visualization",
    description:
      "Walk through your jobsite remotely with immersive, explorable 3D environments.",
    icon: "/icons/cube.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    id: "centralized-information",
    title: "Centralized Project Information",
    description:
      "Drawings, reports, scans, and photos live in one accessible project location.",
    icon: "/icons/data-warehouse-white.svg",
    iconWidth: 18,
    iconHeight: 20,
  },
  {
    id: "secure-access",
    title: "Secure Client Access",
    description:
      "Project information is protected and available only to authorized users.",
    icon: "/icons/lock-white.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    id: "remote-accessibility",
    title: "Remote Project Accessibility",
    description:
      "Stay connected to your project from the office, the field, or anywhere in between.",
    icon: "/icons/global.svg",
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: "organized-records",
    title: "Organized Construction Records",
    description:
      "A structured, searchable history of your project from scan to handover.",
    icon: "/icons/clipboard-data.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "commercial",
    title: "Commercial Construction",
    description:
      "Office towers, retail build-outs, healthcare facilities, and industrial warehouses",
  },
  {
    id: "residential",
    title: "Residential Development",
    description:
      "Multi-family developments, custom residences, and phased housing communities.",
  },
  {
    id: "property",
    title: "Property Development",
    description:
      "Portfolio baselines, asset handovers, and renovation condition records",
  },
  {
    id: "project-management",
    title: "Construction Project Management",
    description:
      "Owner representation, remote site oversight, and stakeholder reporting.",
  },
];

export const SERVICE_SHOWCASE: ServiceShowcaseItem[] = [
  {
    id: "3d-construction-scanning",
    numberLabel: "Service 01",
    title: "3D Construction Scanning",
    description:
      "Capture physical construction spaces and transform them into interactive digital environments that can be explored remotely.",
    image: "/images/service-scanning.png",
    imageAlt:
      "3D laser scanner mounted on a tripod inside a timber-framed construction site",
    imagePosition: "left",
    highlights: [
      "3D Site Scanning",
      "Interactive Virtual Tours",
      "Digital Building Representation",
      "Remote Site Exploration",
      "Matterport Integration",
    ],
  },
  {
    id: "digital-documentation",
    numberLabel: "Service 02",
    title: "Digital Documentation",
    description:
      "Keep all essential project information organized and accessible through centralized digital documentation.",
    image: "/images/service-documentation.png",
    imageAlt:
      "Tablet displaying architectural blueprints beside physical drawings and pens",
    imagePosition: "right",
    highlights: [
      "Construction Drawings",
      "Project Reports",
      "Digital Files",
      "Project Records",
      "Centralized Document Access",
    ],
  },
  {
    id: "construction-measurements",
    numberLabel: "Service 03",
    title: "Construction Measurements",
    description:
      "Access important spatial measurements and dimensional information collected from documented construction environments.",
    image: "/images/service-measurements.png",
    imageAlt:
      "3D scanning equipment capturing structural measurements inside an industrial building",
    imagePosition: "left",
    highlights: [
      "Room Dimensions",
      "Wall Measurements",
      "Floor Measurements",
      "Spatial Information",
      "Measurement Records",
    ],
  },
  {
    id: "progress-documentation",
    numberLabel: "Service 04",
    title: "Progress Documentation",
    description:
      "Maintain organized visual records of construction activities and project development over time.",
    image: "/images/service-progress.png",
    imageAlt:
      "Multi-story concrete construction site with tower cranes documenting build progress",
    imagePosition: "right",
    highlights: [
      "Construction Progress Photos",
      "Project Visual Records",
      "Date-Based Documentation",
      "Progress History",
    ],
  },
];

export const FIVE_STEP_PROCESS: ProcessStep[] = [
  {
    id: "initial-consultation",
    title: "Initial Project Consultation",
    description:
      "Define project scope, milestones, and deliverables with our team.",
    icon: "/icons/scan.svg",
    iconWidth: 24,
    iconHeight: 24,
    connector: {
      src: "/icons/process-5-line-1.svg",
      width: 279,
      height: 11,
    },
  },
  {
    id: "construction-site-scanning",
    title: "Construction Site Scanning",
    description:
      "Technicians capture spatial scans and milestone photos on site.",
    icon: "/icons/data-warehouse.svg",
    iconWidth: 18,
    iconHeight: 20,
    connector: {
      src: "/icons/process-5-line-2.svg",
      width: 266,
      height: 11,
    },
  },
  {
    id: "digital-data-processing",
    title: "Digital Data Processing",
    description:
      "Scan data is verified and converted into clean digital models.",
    icon: "/icons/folder-open.svg",
    iconWidth: 24,
    iconHeight: 24,
    connector: {
      src: "/icons/process-5-line-3.svg",
      width: 265,
      height: 11,
    },
  },
  {
    id: "documentation-organization",
    title: "Documentation Organization",
    description:
      "Drawings, reports, measurements, and dated photos are organized.",
    icon: "/icons/lock.svg",
    iconWidth: 24,
    iconHeight: 24,
    connector: {
      src: "/icons/process-5-line-4.svg",
      width: 266,
      height: 11,
    },
  },
  {
    id: "secure-client-delivery",
    title: "Secure Client Delivery",
    description: "All records are uploaded to your secure Client Portal.",
    icon: "/icons/lock.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: "mission",
    title: "Our Mission",
    description:
      "To simplify construction documentation by making project information more accessible, organized, and digitally connected. We remove friction from jobsite documentation so your team can find, trust, and share the information it needs - without digging through folders.",
  },
  {
    id: "vision",
    title: "Our Vision",
    description:
      "To contribute to a smarter construction industry where digital documentation improves project visibility and information accessibility. We believe every project decision is better when it is backed by an accurate, current record of the physical jobsite.",
  },
];

export const ABOUT_EXPERTISE: ExpertiseItem[] = [
  {
    id: "expertise-scanning",
    serviceId: "3d-construction-scanning",
    title: "3D Construction Scanning",
    description:
      "Create detailed digital construction site scans using advanced technology.",
    icon: "/icons/scan.svg",
  },
  {
    id: "expertise-documentation",
    serviceId: "digital-documentation",
    title: "Digital Documentation",
    description:
      "Organize floor plans, field notes, and visual records into one searchable hub.",
    icon: "/icons/folder-open.svg",
  },
  {
    id: "expertise-measurements",
    serviceId: "construction-measurements",
    title: "Construction Measurements",
    description:
      "Verify dimensions, clearances, and structural alignments directly from site scans.",
    icon: "/icons/measurement.svg",
  },
  {
    id: "expertise-progress",
    serviceId: "progress-documentation",
    title: "Progress Documentation",
    description:
      "Track construction phases over time with dated visual milestones and portal updates.",
    icon: "/icons/folder-open.svg",
  },
];

export const CONTACT_DETAILS: ContactDetailItem[] = [
  {
    id: "mailbox",
    label: "Our Mailbox",
    value: "contact@wsspatial.com",
    href: "mailto:contact@wsspatial.com",
    icon: "/icons/contact-email.svg",
  },
  {
    id: "phone",
    label: "Our Phone",
    value: "(512) 555-0194",
    href: "tel:+15125550194",
    icon: "/icons/contact-phone.svg",
  },
  {
    id: "address",
    label: "Our Address",
    value: "400 Congress Ave, Suite 1800 Austin, TX 78701",
    icon: "/icons/contact-globe.svg",
  },
  {
    id: "hours",
    label: "Business Hours",
    value: "Monday - Friday",
    secondaryValue: "8:00 AM - 6:00 PM CST",
    icon: "/icons/contact-clock.svg",
  },
];

export const PROJECT_TYPES = [
  { label: "Select", value: null },
  { label: "Commercial Construction", value: "commercial" },
  { label: "Residential Development", value: "residential" },
  { label: "Property Development", value: "property" },
  { label: "Industrial & Infrastructure", value: "industrial" },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is 3D Construction Scanning?",
    answer:
      "It is a process of capturing physical construction environments and creating interactive digital representations.",
  },
  {
    id: "faq-2",
    question: "Can I access my project remotely?",
    answer:
      "Yes. Every documented project is hosted in our secure Client Portal so authorized stakeholders can walk through 3D spaces, review measurements, and inspect progress from anywhere 24/7.",
  },
  {
    id: "faq-3",
    question: "Can I view my construction site in 3D?",
    answer:
      "Yes. Our Matterport and LiDAR captures deliver interactive 3D virtual tours and dollhouse views that let your team navigate every room and structural zone online.",
  },
  {
    id: "faq-4",
    question: "Can I download project documents?",
    answer:
      "Yes. Authorized team members can download drawings, field reports, measurement logs, and milestone photo packages directly from the centralized project repository.",
  },
  {
    id: "faq-5",
    question: "How can I request your services?",
    answer:
      "Complete the consultation form above or email contact@wsspatial.com with your site location, project type, and target schedule, and our coordination team will follow up within one business day.",
  },
];

export const FOOTER_SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: "/icons/facebook.svg" },
  { label: "Instagram", href: "https://instagram.com", icon: "/icons/instagram.svg" },
  { label: "YouTube", href: "https://youtube.com", icon: "/icons/youtube.svg" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "/icons/pinterest.svg" },
];

export const FOOTER_CONTACT = [
  {
    label: "info@wsspatial.com",
    href: "mailto:info@wsspatial.com",
    icon: "/icons/mail.svg",
    width: 24,
    height: 24,
  },
  {
    label: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    icon: "/icons/call.svg",
    width: 24,
    height: 24,
  },
  {
    label: "1200 Commerce Avenue, Suite 400, Houston, TX 77002",
    href: undefined,
    icon: "/icons/location-pin.svg",
    width: 24,
    height: 24,
  },
  {
    label: "Monday-Friday: 8:00 AM - 6:00 PM",
    href: undefined,
    icon: "/icons/clock.svg",
    width: 22,
    height: 22,
  },
];
