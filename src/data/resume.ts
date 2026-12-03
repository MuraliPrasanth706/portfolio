export const profile = {
  name: "Murali Prasanth Ponnusamy",
  shortName: "Murali Prasanth",
  title: "Software Engineer II",
  tagline:
    "Full-stack engineer building SaaS products with Node.js, TypeScript and React.",
  location: "Bengaluru, India",
  experienceYears: "4",
  email: "muraliprasanth706@gmail.com",
  phone: "+91 90254 65713",
  github: "https://github.com/MuraliPrasanth706",
  githubUsername: "MuraliPrasanth706",
  linkedin:
    "https://www.linkedin.com/in/murali-prasanth-ponnusamy-640bb8210/",
  leetcode: "https://leetcode.com/u/MuraliPrasanth706/",
  leetcodeUsername: "MuraliPrasanth706",
  resumeFile: "/resume/Murali_Prasanth_Resume.pdf",
} as const;

export const hero = {
  /** Split so the second line can carry the one italic ember emphasis. */
  headlineLead: "I own features from",
  headlineAccent: "database to UI.",
  subheading:
    "Full-stack engineer with 4 years building SaaS for billing, customer support and education. REST and BFF design, authentication, Kafka event workflows, React performance, and production AI document automation.",
  roles: [
    "Node.js & Express",
    "TypeScript & React",
    "Next.js",
    "Kafka & Redis",
    "Python & FastAPI",
    "Full Stack Engineer",
  ],
};

/** The profile rendered as a typeset spec table beside the headline. */
export const heroSpec: Array<{ label: string; value: string; status?: boolean }> = [
  { label: "Base", value: "Bengaluru, India" },
  { label: "Exp", value: "4 years, SaaS product companies" },
  { label: "Core", value: "Node.js · TypeScript · React" },
  { label: "Also", value: "Python · FastAPI · Kafka · Redis" },
  { label: "Now", value: "AI admissions platform — GUS Education" },
  { label: "Status", value: "Open to new roles", status: true },
];

export const about = {
  paragraphs: [
    "I'm a full-stack engineer with four years building SaaS products for billing, customer support and education. I work mainly in Node.js, TypeScript and React, and I own features from the database through to the UI.",
    "At Incresco I architected an AI admissions pipeline in Python and FastAPI for GUS Education India. It pulls applications from the SIS, extracts data from 21 document types with OpenAI Vision, and writes approved results back. It has processed over 1,000 applications at a 98% completion rate, removing three to five hours of manual data entry a day. Making the SIS sync and document access fault-tolerant — automatic retries and S3 link re-signing — cut failed syncs by 90%, and a Chrome extension that flags mismatches between extracted values and SIS records before approval halved review time from 40 minutes to 20.",
    "Before that, at OneBill, I built and owned a Node.js/Express BFF that put the BSS and Self-Care modules behind one REST API for the React front end, serving 150+ business clients. I engineered a Kafka SLA pipeline for response, relief and resolution SLAs that automated reminders and escalations and cut breaches by 10–15%, and on Pricing Studio I built the reusable React components that six billing modules were moved onto, cutting bundle size by 30% and page load from 4.5s to 2.1s.",
    "I care about the parts that decide whether a system holds up: API contracts, permission boundaries, what gets cached, and what happens when a dependency fails mid-request. I also mentor junior engineers through code reviews and day-to-day debugging.",
  ],
  highlights: [
    "4 years shipping production SaaS",
    "Node.js, TypeScript and React",
    "Event-driven workflows with Kafka",
    "Production AI document automation",
  ],
};

export type TechCategory = {
  title: string;
  items: string[];
};

export const techStack: TechCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "FastAPI", "REST", "Kafka"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "TanStack Query",
      "React Native",
      "HTML5",
      "CSS3",
      "Webpack",
      "Vite",
    ],
  },
  {
    title: "Data & Cloud",
    items: ["MySQL", "MongoDB", "Redis", "AWS", "Git", "GitHub Actions"],
  },
  {
    title: "Testing & AI",
    items: [
      "Jest",
      "React Testing Library",
      "Playwright",
      "OpenAI Vision",
      "LLM API integration",
    ],
  },
];

export type ExperienceProject = {
  name: string;
  highlights: string[];
};

export type ExperienceEntry = {
  company: string;
  role: string;
  duration: string;
  location: string;
  projects: ExperienceProject[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Incresco Technology",
    role: "Software Engineer II",
    duration: "Mar 2026 — Present",
    location: "Bengaluru, India",
    projects: [
      {
        name: "AI Admissions Platform — GUS Education India",
        highlights: [
          "Python & FastAPI",
          "OpenAI Vision",
          "21 Document Types",
          "1,000+ Applications",
          "98% Completion",
          "Round-Robin Assignment",
          "Retries & S3 Re-signing",
          "Playwright Scraping",
          "Chrome Extension",
        ],
      },
      {
        name: "APEX — Expert & Quote Management",
        highlights: [
          "RBAC for 3 Roles",
          "Scoped Partner Role",
          "Approval Workflows",
          "Redis Caching",
          "Search · Filter · Pagination",
        ],
      },
    ],
  },
  {
    company: "OneBill Software",
    role: "Software Engineer",
    duration: "Feb 2023 — Mar 2026",
    location: "Bengaluru, India",
    projects: [
      {
        name: "Node.js BFF & Service Desk",
        highlights: [
          "Node.js & Express BFF",
          "One REST API",
          "150+ Business Clients",
          "Kafka SLA Pipeline",
          "Reminders & Escalations",
          "React Native — Android · iOS · Web",
          "TanStack Query",
        ],
      },
      {
        name: "Pricing Studio — Core Billing Product",
        highlights: [
          "10+ Reusable Components",
          "6 Modules GWT to React",
          "30% Smaller Bundle",
          "4.5s to 2.1s Load Time",
          "Code Splitting & Memoization",
        ],
      },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: "AI" | "Web" | "Mobile" | "Backend";
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "AI Admissions Platform",
    description:
      "An AI admissions pipeline in Python and FastAPI that pulls applications from the SIS, extracts data from 21 document types with OpenAI Vision, and writes approved results back. 1,000+ applications processed at 50+ a day and a 98% completion rate, removing 3–5 hours of manual data entry daily. Retries and S3 link re-signing cut failed syncs by 90%.",
    tags: ["Python", "FastAPI", "OpenAI Vision", "MySQL", "AWS S3", "Playwright"],
    category: "AI",
    featured: true,
  },
  {
    title: "APEX — Expert & Quote Management",
    description:
      "Role-based access control across 3 roles, including a scoped partner role that let 5+ external organizations join approval workflows without admin rights. Redis caching on the high-traffic quote search, filter and pagination APIs removed repeated database queries.",
    tags: ["RBAC", "Redis", "REST APIs", "Approval Workflows"],
    category: "Backend",
    featured: true,
  },
  {
    title: "Node.js BFF & Service Desk",
    description:
      "A Node.js/Express Backend-for-Frontend unifying the BSS and Self-Care modules behind one REST API for the React front end, used by 150+ business clients. Includes a Kafka SLA pipeline tracking response, relief and resolution SLAs that automated reminders and escalations and cut breaches by 10–15%.",
    tags: ["Node.js", "Express", "Kafka", "REST", "React Native", "TanStack Query"],
    category: "Backend",
    featured: true,
  },
  {
    title: "Pricing Studio",
    description:
      "Built 10+ reusable React components and custom hooks that became the base for moving six billing modules off GWT, cutting new-screen build time by 30%. Introduced TanStack Query to remove 10% of duplicate API calls, and cut bundle size by 30% and page load from 4.5s to 2.1s.",
    tags: ["React", "TanStack Query", "Code Splitting", "Webpack", "Performance"],
    category: "Web",
    featured: true,
  },
  {
    title: "Smart Healthcare Appointments",
    description:
      "A patient app showing live queue position and wait estimates so patients arrive near their turn, and a web dashboard for doctors to manage the day's queue in real time. MVP shipped in 3 days.",
    tags: ["React", "React Native", "Node.js", "Queue Tracking"],
    category: "Mobile",
    link: "https://github.com/MuraliPrasanth706/hospital-admin",
    featured: true,
  },
];

/**
 * Numbers that came off real, attributable work — each one traceable to a
 * project above, rather than an unverifiable headcount.
 */
export const achievements = [
  { value: "1,000+", label: "applications processed — AI admissions platform" },
  { value: "98%", label: "completion rate in production" },
  { value: "90%", label: "fewer failed SIS syncs" },
  { value: "150+", label: "business clients served by the BFF" },
  { value: "30%", label: "smaller JS bundle — Pricing Studio" },
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Information Technology",
  school: "Government College of Technology, Coimbatore",
  duration: "2020 — 2023",
  detail: "CGPA: 7.9",
};

export const careerTimeline = [
  { year: "2020", label: "Started B.Tech, Information Technology" },
  { year: "2023", label: "Graduated · Joined OneBill Software" },
  { year: "2026", label: "Software Engineer II · Incresco Technology" },
];

export const buildingSection = {
  title: "Building a Product",
  subtitle: "A side project in development",
};

export type BuildingProductItem = {
  name?: string;
  tagline: string;
  description?: string;
  status: string;
  cta: string;
  link?: string;
};

export const buildingProducts: BuildingProductItem[] = [
  {
    name: "UGC Desk",
    tagline: "A CRM for creators and brands.",
    description:
      "Gives creators a stage-by-stage view of every brand deal, from pitch to payment, instead of scattered DMs, emails and spreadsheets — with deal details and brand outreach in one place.",
    status: "In development",
    cta: "Launching soon",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Building", href: "#building" },
  { label: "GitHub", href: "#github" },
  { label: "LeetCode", href: "#leetcode" },
  { label: "Contact", href: "#contact" },
];
