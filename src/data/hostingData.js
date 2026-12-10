export const navItems = [
  { label: "HOME", href: "#home" },
  {
    label: "PAGES",
    children: [
      { label: "ABOUT", href: "#about" },
      { label: "LANDING", href: "#landing" },
      { label: "OUR TEAM", href: "#team" }
    ]
  },
  { label: "CONTACT", href: "#contact" }
];

export const heroFeatures = [
  {
    id: 1,
    title: "Fast Performance",
    description:
      "High-speed NVMe storage and tuned cloud nodes built for fast response times."
  },
  {
    id: 2,
    title: "24/7/365 Support",
    description:
      "Continuous technical assistance whenever you need help with hosting or setup."
  },
  {
    id: 3,
    title: "Scalable Resources",
    description:
      "Increase CPU, memory, and storage smoothly as your project traffic grows."
  }
];

export const hostingCategories = [
  {
    id: 1,
    title: "Web hosting",
    price: "$3.75/mo*",
    description: "Reliable shared cloud hosting for everyday websites."
  },
  {
    id: 2,
    title: "WordPress hosting",
    price: "$4.60/mo*",
    description: "Optimized environment tailored for WordPress sites."
  },
  {
    id: 3,
    title: "VPS hosting",
    price: "$33.99/mo*",
    description: "Dedicated virtual resources with root control."
  },
  {
    id: 4,
    title: "Dedicated hosting",
    price: "$145.99/mo*",
    description: "Full server hardware for high-demand workloads."
  }
];

export const includedPerks = [
  {
    id: 1,
    title: "Free domain",
    description: "Register or connect your domain name smoothly."
  },
  {
    id: 2,
    title: "Site transfers available",
    description: "Move existing websites with minimal downtime."
  },
  {
    id: 3,
    title: "One-click installs",
    description: "Deploy popular CMS and web apps in seconds."
  },
  {
    id: 4,
    title: "Unmetered bandwidth",
    description: "Handle traffic spikes without unexpected overage bills."
  },
  {
    id: 5,
    title: "99.9% uptime",
    description: "Redundant network routing for steady availability."
  },
  {
    id: 6,
    title: "Free SSL certificate",
    description: "Encrypted HTTPS connections enabled for your site."
  }
];

export const pricingPlans = [
  {
    id: 1,
    name: "HATCHLING PLAN",
    price: "$25",
    period: "/ month",
    highlighted: false,
    features: [
      "Single Domain Hosting",
      "50 GB NVMe Storage",
      "Free SSL Certificate",
      "Weekly Automated Backups"
    ]
  },
  {
    id: 2,
    name: "BABY PLAN",
    price: "$59",
    period: "/ month",
    highlighted: true,
    features: [
      "Unlimited Domains",
      "150 GB NVMe Storage",
      "Free SSL & CDN",
      "Daily Automated Backups"
    ]
  },
  {
    id: 3,
    name: "BUSINESS PLAN",
    price: "$79",
    period: "/ month",
    highlighted: false,
    features: [
      "Dedicated Cloud Resources",
      "500 GB NVMe Storage",
      "24/7 Priority Support",
      "Enhanced Security Suite"
    ]
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: "Stella Larson",
    quote:
      "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl."
  },
  {
    id: 2,
    name: "Nick Jhonson",
    quote:
      "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl."
  },
  {
    id: 3,
    name: "Scott Smith",
    quote:
      "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl."
  },
  {
    id: 4,
    name: "Rachel Adams",
    quote:
      "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl."
  }
];

export const operatingSystems = [
  { id: 1, name: "Debian", version: "Latest LTS" },
  { id: 2, name: "Ubuntu", version: "24.04 LTS" },
  { id: 3, name: "CentOS", version: "Stream" },
  { id: 4, name: "Red Hat", version: "Enterprise Linux" },
  { id: 5, name: "AlmaLinux", version: "9.x" },
  { id: 6, name: "Fedora", version: "Server" }
];

export const statsData = [
  { id: 1, value: "79+", label: "Data Centers" },
  { id: 2, value: "289+", label: "Cloud Nodes" },
  { id: 3, value: "1.2M", label: "Active Websites" },
  { id: 4, value: "4.4M", label: "Happy Customers" }
];

export const faqData = [
  {
    id: 1,
    question: "What are the hosting packages you offer?",
    answer:
      "We offer Web hosting, WordPress hosting, VPS hosting, and Dedicated hosting packages tailored to different traffic and resource needs."
  },
  {
    id: 2,
    question: "Does web hosting include a website builder?",
    answer:
      "Yes, plans include tools and templates that help you launch and manage pages quickly."
  },
  {
    id: 3,
    question: "Does Web Hosting Include Email?",
    answer:
      "Yes, email management is supported so you can set up addresses for your domain."
  },
  {
    id: 4,
    question: "Can I 'Test Drive' Any of Your Products?",
    answer:
      "Yes, you can start with our trial options to explore performance and setup before committing."
  }
];

export const supportChannels = [
  {
    id: 1,
    title: "Call us",
    detail: "(010) 456 7890"
  },
  {
    id: 2,
    title: "Chat us",
    detail: "Live Chat"
  },
  {
    id: 3,
    title: "Tweet us",
    detail: "@HostSupport"
  },
  {
    id: 4,
    title: "Find answers",
    detail: "KnowledgeBase"
  }
];

export const teamData = [
  {
    id: 1,
    name: "Jeffrey Brown",
    role: "Creative Leader",
    bio: "Guides visual direction, layout hierarchy, and clean user experiences."
  },
  {
    id: 2,
    name: "Ann Richmond",
    role: "Web Developer",
    bio: "Builds responsive interfaces, structured components, and smooth interactions."
  },
  {
    id: 3,
    name: "Alex Greenfield",
    role: "System Engineer",
    bio: "Oversees server cluster stability, uptime monitoring, and security hardening."
  }
];

export const footerInfo = {
  address: "14 E 12th St, New York",
  phone: "+1 299-670-9615",
  liveChat: "Live chat",
  email: "hi@company.com",
  summary:
    "Reliable web hosting services tailored for your needs. Powered by expert support and trusted infrastructure.",
  helpLinks: ["FAQs", "Services", "Contact Us", "News & Blog"],
  serviceLinks: [
    "Shared Hosting",
    "Managed VPS",
    "Dedicated Services",
    "Domain Registration"
  ]
};