export type StackIconName =
  | "react"
  | "typescript"
  | "javascript"
  | "tanstack"
  | "nodejs"
  | "shield"
  | "socketio"
  | "firebase"
  | "mongodb"
  | "docker"
  | "github"
  | "stripe";

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  service: string;
  industry: string;
  year: string;
  timeline: string;
  result: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  featured: boolean;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  sections: ProjectSection[];
}

export interface StackTile {
  name: string;
  subtitle: string;
  icon: StackIconName;
}

export interface StackLayer {
  id: string;
  tag: string;
  description: string;
  footerLabel: string;
  footerValue: string;
  panelLabel: string;
  tiles: StackTile[];
}

export interface StrengthCard {
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalPageData {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  sections: ProjectSection[];
}

export const profile = {
  shortName: "Sudhev",
  fullName: "Sudhev Suresh",
  monogram: "SS",
  role: "MERN Stack Developer",
  tagline: "MERN stack developer building reliable, scalable web systems",
  aboutHeadlinePrefix: "Hi, I’m Sudhev Suresh.",
  aboutHeadlineMuted: "MERN stack developer building reliable systems",
  footerDescription:
    "MERN stack developer building reliable, scalable web systems with Node.js, TypeScript, React, and AWS.",
  email: "sudhevsureshae@gmail.com",
  github: "https://github.com/sudhev0011",
  linkedin: "https://www.linkedin.com/in/sudhev-suresh",
  resumeUrl: "/resume/sudhev-resume.pdf",
  resumeFileName: "Sudhev-Suresh-Resume.pdf",
  availability: "Open to MERN & Full-Stack roles",
  location: "India",
  languages: ["English", "Hindi", "Malayalam (Mother Tongue)"],
  storyParagraphs: [
    "I am a full-stack developer skilled in Node.js, TypeScript, React, MongoDB, Express, and Clean Architecture, focused on building reliable and scalable systems.",
    "I have hands-on experience with event-driven architectures, secure JWT and OAuth authentication, Docker-based execution, real-time chat with Socket.io, and automated AWS EC2 deployments.",
    "With a Bachelor of Commerce in Finance from Kannur University, operations experience at DHL Express Bangalore Gateway, NSS volunteering at MG College, Iritty, and ongoing MERN stack training at Brototype, I build software in English, Hindi, and Malayalam.",
  ],
};

export const projects: Project[] = [
  {
    slug: "multi-service-platform",
    title: "Multi-Service Providing Platform",
    service: "MERN Stack",
    industry: "Service Marketplace",
    year: "2026",
    timeline: "End-to-end",
    result: "3-role RBAC, Socket.io chat & AWS EC2 CI/CD",
    summary:
      "A MERN stack service marketplace with 3-role access control, real-time chat, and Stripe webhooks.",
    coverImage: "/images/multi-service-cover.png",
    coverAlt: "Upward — Multi-Service Providing Platform web application preview",
    featured: true,
    liveUrl: "https://www.sudhev.in",
    techStack: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "JWT & OAuth",
      "Clean Architecture",
      "Socket.io",
      "Firebase",
      "Stripe Webhooks",
      "AWS EC2",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/sudhev0011",
    sections: [
      {
        heading: "Overview",
        body: "Built from scratch with the MERN stack (MongoDB, Express, React, Node.js) as a service providing platform supporting three distinct user roles.",
      },
      {
        heading: "Architecture and authentication",
        body: "Structured the backend using Clean Architecture and SOLID principles. Designed authentication with JWT and OAuth, paired with role-based access control across all three user roles.",
      },
      {
        heading: "Real-time features, payments, and deployment",
        body: "Implemented real-time chat between clients and providers along with in-app notifications via Socket.io, plus push notifications with Firebase. Integrated Stripe payments with webhook event handling and automated deployments to AWS EC2 using GitHub Actions.",
      },
    ],
  },
  {
    slug: "merchandise-platform",
    title: "Merchandise Platform",
    service: "MERN Stack",
    industry: "E-commerce",
    year: "2025",
    timeline: "End-to-end",
    result: "MVC backend, Razorpay & wallet on AWS EC2",
    summary:
      "A MERN stack store for coffee powder and equipment with Razorpay, wallet, and drag-and-drop features.",
    coverImage: "/images/merchandise-cover.png",
    coverAlt: "Black Beans — Merchandise Platform e-commerce preview",
    featured: true,
    techStack: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "JWT & OAuth",
      "MVC Pattern",
      "Razorpay",
      "Wallet System",
      "Drag & Drop",
      "AWS EC2",
    ],
    githubUrl: "https://github.com/sudhev0011",
    sections: [
      {
        heading: "Overview",
        body: "Built from scratch with the MERN stack (MongoDB, Express, React, Node.js) as an e-commerce platform for coffee powder and brewing equipment.",
      },
      {
        heading: "Authentication and backend",
        body: "Structured the backend using the MVC pattern and implemented secure JWT and OAuth authentication with role-based access control.",
      },
      {
        heading: "Commerce features and deployment",
        body: "Implemented interactive drag-and-drop features, Razorpay payment integration, and an in-app wallet system, deployed on AWS EC2.",
      },
    ],
  },
];

export const stackLayers: StackLayer[] = [
  {
    id: "frontend",
    tag: "Frontend & UI",
    description:
      "JavaScript, TypeScript, React, and TanStack Query for fast, responsive web applications.",
    footerLabel: "Stack",
    footerValue: "React · TypeScript",
    panelLabel: "FRONTEND & STATE",
    tiles: [
      { name: "React", subtitle: "Component UI", icon: "react" },
      { name: "TypeScript", subtitle: "Type safety", icon: "typescript" },
      { name: "JavaScript", subtitle: "ES6+ runtime", icon: "javascript" },
      { name: "TanStack Query", subtitle: "Server state & cache", icon: "tanstack" },
    ],
  },
  {
    id: "backend",
    tag: "Backend & Real-Time",
    description:
      "Node.js, Express, Clean Architecture, SOLID, JWT/OAuth RBAC, Socket.io, and Firebase.",
    footerLabel: "Stack",
    footerValue: "Node.js · Express",
    panelLabel: "BACKEND & REAL-TIME",
    tiles: [
      { name: "Node.js & Express", subtitle: "Clean Architecture", icon: "nodejs" },
      { name: "JWT & OAuth RBAC", subtitle: "3-role access control", icon: "shield" },
      { name: "Socket.io", subtitle: "Live chat & alerts", icon: "socketio" },
      { name: "Firebase", subtitle: "Push notifications", icon: "firebase" },
    ],
  },
  {
    id: "cloud",
    tag: "Data, Cloud & DevOps",
    description:
      "MongoDB, PostgreSQL, Redis, Docker, AWS EC2 & S3, Stripe, Razorpay, and GitHub Actions.",
    footerLabel: "Stack",
    footerValue: "MongoDB · AWS",
    panelLabel: "DATA, CLOUD & PAYMENTS",
    tiles: [
      { name: "MongoDB & PostgreSQL", subtitle: "Redis caching", icon: "mongodb" },
      { name: "Docker & AWS EC2/S3", subtitle: "Containerized deploy", icon: "docker" },
      { name: "GitHub Actions", subtitle: "Automated CI/CD", icon: "github" },
      { name: "Stripe & Razorpay", subtitle: "Webhooks & wallets", icon: "stripe" },
    ],
  },
];

export const strengths: StrengthCard[] = [
  {
    title: "Clean Architecture & SOLID",
    description:
      "Structured backends built with Clean Architecture, SOLID principles, and the MVC pattern.",
  },
  {
    title: "Secure Auth & RBAC",
    description:
      "Authentication with JWT and OAuth, multi-role access control, debugging, and error handling.",
  },
  {
    title: "Real-Time & Payments",
    description:
      "Live chat and notifications with Socket.io and Firebase, plus Stripe webhooks, Razorpay, and wallets.",
  },
  {
    title: "Cloud, CI/CD & Teamwork",
    description:
      "Docker, AWS EC2 and S3, GitHub Actions, clear communication, and strong organisation skills.",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "MERN Stack Course",
    organization: "Brototype",
    period: "Ongoing",
  },
  {
    role: "Clearance Support & Operations Intern",
    organization: "DHL Express Bangalore Gateway, India",
    period: "Dec 2022 to Apr 2023",
  },
  {
    role: "Bachelor of Commerce (Finance)",
    organization: "Kannur University",
    period: "2022",
  },
];

export const coreTools: { name: string; icon: StackIconName }[] = [
  { name: "React", icon: "react" },
  { name: "Node.js", icon: "nodejs" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Docker", icon: "docker" },
];

export const faqs: FaqItem[] = [
  {
    question: "What is your core tech stack?",
    answer:
      "I work with JavaScript, TypeScript, React, and TanStack Query on the frontend, and Node.js, Express, MongoDB, PostgreSQL, and Redis on the backend.",
  },
  {
    question: "How do you structure backend applications?",
    answer:
      "I build backends using Clean Architecture and SOLID principles or the MVC pattern, with JWT and OAuth authentication and role-based access control.",
  },
  {
    question: "Have you built real-time and payment features?",
    answer:
      "Yes. I have implemented real-time chat and in-app notifications with Socket.io, push notifications with Firebase, Stripe webhooks, Razorpay, and a wallet system.",
  },
  {
    question: "What cloud and DevOps tools do you use?",
    answer:
      "I use Docker, Git, GitHub, and AWS EC2 and S3, including automated deployments with GitHub Actions.",
  },
  {
    question: "What is your education and work background?",
    answer:
      "I hold a Bachelor of Commerce in Finance from Kannur University, am completing a MERN Stack course at Brototype, and interned in Operations and Clearance Support at DHL Express.",
  },
  {
    question: "What languages do you speak?",
    answer:
      "I speak English, Hindi, and Malayalam (mother tongue), and I am open to full-stack and MERN developer opportunities.",
  },
];

export const contactSteps = [
  { number: "01", text: "I reply within one working day" },
  { number: "02", text: "We discuss your role or project scope" },
  { number: "03", text: "We align on tech stack and timeline" },
];

export const legalPages: Record<string, LegalPageData> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "December 1, 2026",
    summary: "How I collect, use and protect the information you share with me.",
    sections: [
      {
        heading: "What I collect",
        body: "When you use the contact form, I receive your name, email address, project type, timeline, and message. Basic anonymous analytics may record which pages are visited.",
      },
      {
        heading: "How I use it",
        body: "I use your details only to reply to you and discuss opportunities or projects. I never sell or share your information with anyone for marketing.",
      },
      {
        heading: "Your rights",
        body: "You can ask me to show, change or delete the information I hold about you. Write to sudhevsureshae@gmail.com and I will reply within 30 days.",
      },
    ],
  },
  "terms-of-service": {
    slug: "terms-of-service",
    title: "Terms of Service",
    updated: "December 1, 2026",
    summary: "The simple rules for using this website and working with me.",
    sections: [
      {
        heading: "Using this website",
        body: "You may browse and share this website for personal or hiring review. Please ask before reusing custom project visuals or copy.",
      },
      {
        heading: "Working together",
        body: "Every project starts with a clear written scope covering deliverables, architecture, timeline, and terms before development begins.",
      },
      {
        heading: "Contact",
        body: "Questions about these terms? Write to sudhevsureshae@gmail.com.",
      },
    ],
  },
};
