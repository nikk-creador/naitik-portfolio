export const CONTACT = {
  email: "mailto:dev.naitik17@gmail.com",
  github: "https://github.com/nikk-creador",
  linkedin: "https://linkedin.com/in/naitik-bhavsar-b385051b0",
};

const buddyBotReel = "https://www.instagram.com/reel/DBJyDufSPDK/";

export const PLATTER_CHECKOUT_PHOTO = {
  src: "/projects/platter/app-store-checkout.jpg",
  alt: "Platter’s App Store screenshot showing the iPad invoice and split-bill checkout controls",
  width: 900,
  height: 675,
};

export const FEATURED_WORK = [
  {
    category: "Hospitality · Mobile payments",
    title: "Platter Management Platform",
    slug: "platter",
    art: "floor",
    desc: "Built a restaurant POS workflow that takes staff from the floor plan to checkout on iPad and phones. Staff can split a check by seat, divide shared items evenly, and collect each guest’s payment through Stripe Terminal or Tap to Pay.",
    tags: ["React Native", "Stripe Terminal", "Tailwind CSS"],
    coverPhoto: PLATTER_CHECKOUT_PHOTO,
    details: {
      sections: [
        {
          title: "The workflow",
          text: "Restaurant staff move from the floor plan to an order, then from the order to checkout. On iPad, the app can show more of the floor at once. On phones, staff still need to reach the same table, seat, and payment actions within a smaller layout.",
        },
        {
          title: "My contribution",
          text: "I designed and implemented the split-bill logic for checkout. I also built the custom floor plan and reusable React Native layouts for iPad and phones, integrated Stripe Terminal and Tap to Pay, and refactored older interface components to reduce input lag. My work included system-wide dark mode, webhook-triggered kitchen ticket printing, SendGrid email notifications, the Google Play release, and code reviews for reusable UI patterns.",
        },
        {
          title: "How I handled shared items",
          text: "A table can order individual meals and share an appetizer on the same check. I designed the logic to keep seat-assigned items on each guest’s bill and divide shared items evenly across the seats. A server can review each guest’s total and take separate payments without calculating shares by hand.",
        },
        {
          title: "Payments in the shipped product",
          text: "My checkout work included Stripe Terminal and Tap to Pay. Platter’s current product site also documents Moneris card processing, so the provider shown in its public product materials can differ from the Stripe integration described here.",
        },
      ],
      workflowTitle: "How a seat-based split works",
      workflow: [
        { label: "Open the table", text: "Start from the floor plan and open a table with items assigned to individual seats." },
        { label: "Split at checkout", text: "Choose Split by Seat. Platter groups assigned items into separate guest bills and distributes shared items evenly across seats." },
        { label: "Take separate payments", text: "Staff review each guest’s amount, then process the payments individually." },
      ],
    },
    photos: [
      { src: "/projects/platter/ipad-floor-plan.webp", alt: "Platter POS floor plan on iPad with table layouts and live seat timers", width: 2000, height: 1500 },
      { src: "/projects/platter/iphone-order-status.webp", alt: "Platter POS order status on iPhone showing items grouped by seat", width: 1000, height: 2173 },
    ],
    links: [
      { label: "Visit Platter’s website", href: "https://plattermanagement.com/" },
      { label: "View Platter Restaurant POS on the App Store", href: "https://apps.apple.com/ca/app/platter-restaurant-pos/id6504882924" },
    ],
  },
  {
    category: "Enterprise · Conversational AI",
    title: "BuddyBot",
    slug: "buddybot",
    art: "dialogue",
    desc: "Built the chat interface that lets users ask for NetSuite data in plain language and see results in the conversation. The workflow cut manual search time by a reported 40%.",
    tags: ["React", "OpenAI API", "NetSuite API"],
    coverPhoto: { src: "/projects/buddybot/product-overview.jpg", alt: "BuddyBot product overview with a preview of its NetSuite database agent", width: 1280, height: 720 },
    details: {
      sections: [
        {
          title: "The problem",
          text: "Looking up a figure in NetSuite can mean navigating several screens and reports. BuddyBot gives users a chat interface where they can ask a question in plain language and review the resulting ERP data in the conversation.",
        },
        {
          title: "My contribution",
          text: "I designed and implemented the React chat interface and collaborated on the OpenAI and NetSuite integration so questions and responses could flow through the UI. My project record reports a 40% reduction in manual search time for the workflow.",
        },
        {
          title: "Team architecture",
          text: "The SixPatterns case study documents a React frontend, a Ruby on Rails backend, and PostgreSQL and Oracle NetSuite in the data stack. Rails maintains a map of the organization’s NetSuite setup, selects the relevant table context for each question, and queries NetSuite after OpenAI translates the request.",
        },
      ],
      workflowTitle: "From question to ERP result",
      workflow: [
        { label: "Ask in plain language", text: "A user asks for quarterly revenue by region in the React chat interface." },
        { label: "Find the relevant data", text: "The Rails backend selects relevant NetSuite table context and passes it to the OpenAI API for query translation." },
        { label: "Return the result", text: "The backend queries NetSuite and returns the result to the chat. The published example shows a regional revenue table and a follow-up question." },
      ],
    },
    photos: [
      { src: "/projects/buddybot/chat-interface.jpg", alt: "BuddyBot chat showing a NetSuite revenue query and a table of results by region", width: 1280, height: 800 },
    ],
    reel: {
      href: buddyBotReel,
      cover: { src: "/projects/buddybot/reel-cover.jpg", alt: "BuddyBot launch reel cover from ERP Buddies", width: 640, height: 360 },
    },
    links: [
      { label: "Watch BuddyBot on Instagram", href: buddyBotReel },
      { label: "Read the SixPatterns technical case study", href: "https://www.sixpatterns.com/clients/buddy-bot" },
    ],
  },
  {
    category: "Research · Computer vision",
    title: "Plant Disease Prediction",
    slug: "plant-disease",
    art: "vision",
    desc: "Built a computer vision prototype to explore whether a convolutional neural network could classify plant disease from visible symptoms in photos.",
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
