export const CONTACT = {
  email: "mailto:dev.naitik17@gmail.com",
  github: "https://github.com/nikk-creador",
  linkedin: "https://linkedin.com/in/naitik-bhavsar-b385051b0",
};

type Photo = { src: string; alt: string; width: number; height: number };

type Project = {
  category: string;
  title: string;
  slug: string;
  art: string;
  story?: string;
  desc: string;
  tags: string[];
  coverPhoto?: Photo;
  photos?: Photo[];
  reel?: { href: string; cover: Photo };
  links?: { label: string; href: string }[];
  details?: {
    sections: { title: string; text: string }[];
    workflowTitle: string;
    workflow: { label: string; text: string }[];
  };
};

export const FEATURED_WORK: Project[] = [
  {
    category: "Hospitality · Mobile payments",
    title: "Platter Management Platform",
    slug: "platter",
    art: "floor",
    desc: "Built adaptive layouts for iPad and phones, a custom floor plan for table management, and split-bill logic for complex payments. Integrated Stripe Terminal and Tap to Pay.",
    tags: ["React Native", "Stripe Terminal", "Tailwind CSS"],
  },
  {
    category: "Enterprise · Conversational AI",
    title: "BuddyBot",
    slug: "buddybot",
    art: "dialogue",
    desc: "Built a chat interface for querying NetSuite ERP in plain language, with a reported 40% reduction in manual search time.",
    tags: ["React", "OpenAI API", "NetSuite API"],
  },
  {
    category: "Research · Computer vision",
    title: "Plant Disease Prediction",
    slug: "plant-disease",
    art: "vision",
    story: "This research project applies a convolutional neural network to images for plant disease classification.",
    desc: "Built an image classification tool using a convolutional neural network to identify signs of plant disease.",
    tags: ["Deep learning", "CNN"],
  },
];

export const ROLE_ITEMS = [
  {
    title: "Associate Analyst · SAP Technical",
    company: "CloudLabs",
    timeline: "Jan 2026 – Jul 2026",
    summary: "Built SAP ABAP programs, optimized SQL queries using the Data Dictionary, and helped translate business requirements into specifications for SAP BTP deployments.",
  },
  {
    title: "Mobile App Developer",
    company: "Platter Management",
    timeline: "Aug 2025 – Sep 2025",
    summary: "Shipped adaptive layouts and dark mode, implemented real-time kitchen order printing via webhooks, and managed the Google Play release.",
  },
  {
    title: "Product Developer",
    company: "ERP Buddies",
    timeline: "Jan 2023 – Jul 2024",
    summary: "Built invoicing and order management features, integrated payment hardware, and handled iOS App Store deployment. Developed the frontend for BuddyBot.",
  },
  {
    title: "React.js Intern",
    company: "Tagline Infotech LLP",
    timeline: "Jun 2023 – Nov 2023",
    summary: "Developed reusable React components and integrated REST APIs with Redux for dashboard state.",
  },
];

export const EDUCATION = [
  {
    school: "Lakehead University",
    degree: "MSc in Computer Science",
    timeline: "Sep 2026 – Expected May 2028",
  },
  {
    school: "Parul University",
    degree: "BTech in Computer Science and Engineering",
    timeline: "Jul 2019 – May 2023",
  },
];
