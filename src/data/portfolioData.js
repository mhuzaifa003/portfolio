export const OPERATOR_PROFILE = {
  name: "Muhammad Huzaifa Hameed",
  handle: "mhuzaifa003",
  role: "Software Developer & Systems Builder",
  status: "AVAILABLE FOR OPPORTUNITIES",
  location: "SECTOR // PK-ISB",
  bio: "Computer Science undergraduate and full-stack builder focused on high-utility web platforms, cross-browser extensions, and low-level systems architecture. I engineer clean, modular tools that solve real workflow bottlenecks.",
  resumeUrl: "/Muhammad_Huzaifa_Hameed_Resume.pdf",
  contact: {
    email: "huzaifa.hameed03@gmail.com",
    github: "https://github.com/mhuzaifa003",
    linkedin: "https://www.linkedin.com/in/mhuzaifa003/",
  },
};

export const SKILL_DOMAINS = [
  {
    id: "web",
    code: "DOM-01",
    label: "Web & Frontend",
    summary: "Interactive React applications, responsive UI systems, and static-first deployments.",
    skills: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Vite", "Vercel"],
  },
  {
    id: "extensions",
    code: "DOM-02",
    label: "Browser Extensions",
    summary: "Cross-browser WebExtensions (MV3) published on Chrome Web Store & Mozilla Add-ons.",
    skills: ["WebExtensions API", "DOM Scraping", "Manifest V3", "Firefox Add-ons", "Chrome Store", "Local Storage"],
  },
  {
    id: "systems",
    code: "DOM-03",
    label: "Systems & C++",
    summary: "Data structures, manual memory management, Linux environments, and algorithmic problem solving.",
    skills: ["C++", "Data Structures", "Algorithms", "Linux / Bash", "Git", "Digital Logic"],
  },
  {
    id: "backend",
    code: "DOM-04",
    label: "Backend & Databases",
    summary: "Relational schema design, CRUD pipelines, and server-side web integrations.",
    skills: ["SQL", "MySQL / MariaDB", "PHP", "REST APIs", "JSON Architecture"],
  },
];

export const PROJECTS = [
  {
    id: "MOD-01",
    title: "CS Department Student Hub",
    subtitle: "Centralized Academic Portal & Resource Platform",
    domain: "web",
    status: "LIVE // VERCEL",
    featured: true,
    description:
      "A comprehensive React web portal built for Computer Science students featuring an interactive campus navigator, course prerequisite visualizer, automated assignment title-page PDF generator, faculty directory, and curated academic archive.",
    highlights: [
      "Interactive prerequisite graph & campus map",
      "Client-side assignment cover PDF generator",
      "Zero-backend static data architecture for instant load speeds",
    ],
    // Language weights per project (automatically normalized to 100%)
    languages: {
      JavaScript: 59,
      CSS: 40.7,
      HTML: 0.3,
    },
    tags: ["React", "JavaScript", "Tailwind CSS", "Vite", "Vercel"],
    links: [
      {
        label: "Visit StudentHub",
        url: "https://cs-dept-studenthub.vercel.app/",
        type: "live",
      },
      {
        label: "GitHub Repo",
        url: "https://github.com/mhuzaifa003/CS-Dept.-StudentHub",
        type: "github",
      },
    ],
  },
  {
    id: "MOD-02",
    title: "Tasjeel Watch",
    subtitle: "Cross-Browser University Portal Companion Extension",
    domain: "extensions",
    status: "PUBLISHED // CHROME & FIREFOX",
    featured: true,
    description:
      "A lightweight, privacy-first browser extension published on both the Chrome Web Store and Mozilla Firefox Add-ons. Parses student portal data locally to track course materials, gradebook averages, fee invoices, and earned credit hours.",
    highlights: [
      "100% local DOM parsing with zero external data collection",
      "Unified cross-browser codebase for Chromium & Firefox",
      "Automated GPA/gradebook and credit-hour telemetry",
    ],
    languages: {
      JavaScript: 93.2,
      CSS: 3.6,
      HTML: 3.2,
    },
    tags: ["JavaScript", "WebExtensions API", "Manifest V3", "HTML/CSS", "DOM Parsing"],
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/tasjeel-watch/emlefkoknecdifieopknoikpodekmpfh",
        type: "chrome",
      },
      {
        label: "Firefox Add-ons",
        url: "https://addons.mozilla.org/en-US/firefox/addon/tasjeel-watch/",
        type: "firefox",
      },
      {
        label: "Github Repo",
        url: "https://github.com/mhuzaifa003/Tasjeel-Watch",
        type: "github",
      }
    ],
  },
{
    id: "MOD-03",
    title: "Apex Express Database",
    subtitle: "Full-Stack Courier & Shipment Tracking Platform (MySQL + PHP)",
    domain: "backend",
    status: "FULLSTACK // PHP + SQL",
    featured: false,
    description:
      "A relational database and full-stack web platform built for courier and parcel logistics. Engineered around a normalized MySQL schema and Entity Relationship Diagram (ERD), pairing a public shipment tracking portal with a server-side admin operations dashboard.",
    highlights: [
      "Normalized MySQL database schema backed by full ERD documentation",
      "Real-time parcel & shipment tracking interface (tracking.php)",
      "Dedicated Admin Dashboard for managing deliveries, records, and logistics workflows",
    ],
    languages: {
      CSS: 48.4,
      PHP: 36.4,
      HTML: 15.2,
    },
    tags: ["PHP", "MySQL", "SQL", "HTML5", "CSS3", "ERD Modeling"],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/mhuzaifa003/Apex-Express-Database",
        type: "github",
      },
    ],
  },
];