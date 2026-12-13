export interface ProjectCaseStudy {
  overview: string;
  purpose: string;
  roleAndContributions: string[];
  technicalStack: string;
  statusOutcome: string;
}

export interface Project {
  title: string;
  category: string;
  classification?: string;
  projectGroup?: "business-demo" | "web-app";
  isDemo?: boolean;
  technologies?: string[];
  event?: string;
  role?: string;
  status?: string;
  statusPreview?: string;
  description?: string;
  contribution?: string[];
  caseStudy?: ProjectCaseStudy;
  liveUrl?: string;
  storefrontUrl?: string;
  adminUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  image?: string;
}

export interface AchievementModuleScore {
  module: string;
  nsqfLevel: string;
  maximum: number;
  obtained: number;
  percentage: string;
}

export interface AchievementMetadata {
  recipient?: string;
  candidate?: string;
  team?: string;
  achievement?: string;
  initiative?: string;
  category?: string;
  score?: string;
  assessment?: string;
  signatories?: string[];
}

export interface Achievement {
  title: string;
  detail: string;
  description?: string;
  issuer: string;
  year: string;
  fileSize?: string;
  pdfUrl?: string;
  certificateImage?: string;
  externalUrl?: string;
  certificateId?: string;
  featured?: boolean;
  category?: string;
  metadata?: AchievementMetadata;
  scorecard?: AchievementModuleScore[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location?: string;
  github: string;
  linkedin: string;
}

export interface SkillItem {
  name: string;
  iconName: string;
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export interface AboutDetail {
  label: string;
  value: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period?: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details?: string;
}

export interface ServiceItem {
  title: string;
  price: string;
  description: string;
  idealFor: string;
  features: string[];
  popular?: boolean;
}

export interface ServiceCategory {
  title: string;
  description: string;
  items: ServiceItem[];
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://akashprabhu-portfolio.vercel.app";

export const SECTION_NUMBERS = {
  about: "01",
  services: "02",
  skills: "03",
  featuredProject: "04",
  projects: "05",
  process: "06",
  resume: "07",
  clientTrust: "08",
  contact: "09",
  achievements: "01",
} as const;

export interface PortfolioData {
  name: string;
  professionalTitle: string;
  heroIntro: string;
  siteUrl: string;
  photo?: string;
  resumeUrl: string;
  cvUrl: string;
  about: {
    paragraphs: string[];
    details: AboutDetail[];
    photo?: string;
  };
  skillGroups: SkillCategory[];
  serviceCategories: ServiceCategory[];
  serviceDisclaimer: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: Project[];
  achievements: Achievement[];
  contact: ContactInfo;
}

export const portfolioData: PortfolioData = {
  name: "Akash Prabhu P",
  professionalTitle: "Frontend-Focused Full Stack Developer",
  heroIntro:
    "I build modern, responsive websites and practical web solutions for small businesses and professionals across Tiruvallur, Chennai, and nearby areas. I help businesses establish a clear digital presence and make it easier for potential customers to learn about and contact them.",
  siteUrl: siteUrl,
  photo: "/images/akash-prabhu.jpg",
  resumeUrl: "/documents/Akash_Prabhu_Resume.pdf",
  cvUrl: "/documents/Akash_Prabhu_CV.pdf",
  about: {
    photo: "/images/akash-prabhu.jpg",
    paragraphs: [
      "I'm an independent freelance web developer serving Tiruvallur, Chennai, and nearby areas. I help small businesses and professionals establish a clear digital presence through responsive landing pages, business websites, personal portfolios, and website redesigns. Where appropriate, I also build smaller web applications based on the client's requirements.",
      "My primary focus is frontend development using React, Next.js, TypeScript, and Tailwind CSS, supported by practical experience with Node.js, REST APIs, and databases. I aim to deliver maintainable, user-friendly websites that work across mobile, tablet, and desktop devices. I also provide technical guidance when a client needs help understanding or managing the delivered website; the scope is agreed for each project. Alongside my freelance work, I'm pursuing a B.E. in Computer Science and Engineering at Jaya Engineering College (Anna University, 2024–2028).",
    ],
    details: [
      {
        label: "Education",
        value: "B.E. CSE — Jaya Engineering College (Anna University, Reg. 2021)",
      },
      {
        label: "Primary Focus",
        value: "Frontend Development (React, Next.js, TypeScript)",
      },
      {
        label: "Expansion",
        value: "Backend APIs, Databases & Project Integration",
      },
    ],
  },
  skillGroups: [
    {
      title: "Core Web Technologies",
      items: [
        { name: "HTML5", iconName: "html" },
        { name: "CSS3", iconName: "css" },
        { name: "JavaScript", iconName: "javascript" },
        { name: "Git", iconName: "git" },
        { name: "GitHub", iconName: "github" },
      ],
    },
    {
      title: "Frontend Technologies",
      items: [
        { name: "React", iconName: "react" },
        { name: "Tailwind CSS", iconName: "tailwind" },
        { name: "TypeScript", iconName: "typescript" },
        { name: "Next.js", iconName: "nextjs" },
      ],
    },
    {
      title: "Backend & Data Technologies",
      items: [
        { name: "Node.js", iconName: "nodejs" },
        { name: "Express", iconName: "api" },
        { name: "Firebase", iconName: "database" },
        { name: "Cloud Firestore", iconName: "database" },
        { name: "PostgreSQL", iconName: "postgresql" },
        { name: "Supabase", iconName: "database" },
        { name: "REST API integration", iconName: "api" },
      ],
    },
    {
      title: "Development Workflow",
      items: [
        { name: "AI-assisted development", iconName: "ai" },
        { name: "Reading and modifying existing code with AI support", iconName: "" },
        { name: "AI-assisted debugging", iconName: "" },
        { name: "Functional testing", iconName: "" },
        { name: "Git-based collaboration", iconName: "git" },
      ],
    },
  ],
  experience: [
    {
      role: "Freelance Web Developer",
      company: "Independent & Collaborative Web Development",
      period: "2026 – Present",
      location: "Tiruvallur & Chennai, India",
      highlights: [
        "Building web projects independently and contributing to collaborative client projects, focusing on frontend development and AI-assisted full-stack project development.",
        "Handled complete frontend implementation, testing, and deployment for Gurukula Tuition and Fitness Freaks in a development partnership.",
        "Use AI-assisted development tools alongside manual code review, functional testing, and deployment verification.",
      ],
    },
    {
      role: "Institutional & Internship Task Development",
      company: "Jaya Group ERP · Medislot · LinguaNest",
      period: "2026",
      location: "Chennai, India",
      highlights: [
        "Contributed core entities, RBAC, access controls, period-wise attendance, substitutions, holiday/working-day management, student TC, and class changes/CC to the centralized Jaya Group ERP system.",
        "Developed Medislot (completed functional demo) and worked on LinguaNest (in active development) as internship task projects.",
      ],
    },
    {
      role: "Frontend Contributor (Skills Assessment)",
      company: "Stellar72 — Practical Assessment",
      period: "January 2026 – May 2026",
      location: "Chennai, India",
      highlights: [
        "Contributed approximately 35% of frontend development as part of a collaborative skills assessment.",
        "Implemented responsive UI components and predefined Q&A flows using React, TypeScript, and Tailwind CSS.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering — Computer Science and Engineering",
      institution: "Jaya Engineering College (Anna University, Regulation 2021)",
      period: "September 2024 – April 2028",
      location: "Chennai, India",
      details: "Current Status: Third Year · CGPA: 7.96/10",
    },
    {
      degree: "Higher Secondary Education",
      institution: "Grace Park Convent Matriculation Higher Secondary School",
      period: "June 2022 – April 2024",
      location: "Chennai, India",
    },
  ],
  projects: [
    // ─── FEATURED PROJECT ───────────────────────────────────────────────────────
    {
      title: "EMS — Ecommerce Management System (Thangam Stores)",
      category: "E-commerce / Full Stack Application",
      role: "Sole Developer",
      description:
        "A click-and-collect ecommerce system independently developed for Thangam Stores, featuring a customer storefront, an administrative order-management panel, and Android WebView applications. It supports live inventory, customer ordering, order-status tracking, and pickup verification using Firebase services. Customers place orders online and complete payment in person; online payment processing is not supported.",
      contribution: [
        "Sole developer responsible for end-to-end architecture, frontend, backend, and deployment.",
        "Built the customer storefront, administrative order-management panel, and Android WebView integration.",
        "Designed Cloud Firestore data modelling for live inventory and order-status tracking.",
        "Implemented Firebase Cloud Functions and Firebase Authentication for admin access.",
      ],
      storefrontUrl: "https://ecommerce-storefront-client.vercel.app/",
      adminUrl: "https://ems-admin-panel-provider.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/EMS",
      featured: true,
      image: "/projects/ems.png",
    },
    {
      title: "Privacy Leak Detector",
      category: "Privacy & Security Web Application",
      classification: "Independent / Hackathon Project",
      projectGroup: "web-app",
      role: "Developer",
      technologies: ["JavaScript", "Vite", "Python", "FastAPI"],
      description:
        "A privacy-focused web application that detects explicit sensitive information and contextual risks in messages before sharing. It supports English, Tamil and Tanglish, document/image analysis, deterministic detection and optional AI-assisted rewriting.",
      contribution: [
        "Implemented explicit sensitive-data detection for credentials and personal information.",
        "Developed contextual risk analysis for combinations of otherwise ordinary information.",
        "Integrated the Vite frontend with a FastAPI backend and multilingual analysis workflows.",
      ],
      liveUrl: "https://privacy-leak-detector.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/Privacy-Leak-Detector",
      featured: true,
      image: "/projects/privacy-leak-detector.png",
    },
    // ─── BUSINESS WEBSITES & DIGITAL EXPERIENCES ────────────────────────────────
    {
      title: "Gurukula Tuition",
      category: "Collaborative Client Project · Education",
      classification: "Collaborative Client Project",
      projectGroup: "business-demo",
      isDemo: false,
      role: "Frontend Implementation, Testing & Deployment",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "Developed a responsive tuition institute landing page, independently handling frontend implementation, testing, and deployment as part of a development partnership for a friend's client.",
      contribution: [
        "Complete frontend implementation",
        "Testing",
        "Deployment",
      ],
      liveUrl: "https://gurukula-tuition.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/gurukula-tuition",
      featured: false,
      image: "/projects/gurukula-tuition.png",
    },
    {
      title: "Fitness Freaks",
      category: "Collaborative Client Project · Fitness",
      classification: "Collaborative Client Project",
      projectGroup: "business-demo",
      isDemo: false,
      role: "Frontend Implementation, Testing & Deployment",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      description:
        "Developed a fitness-focused landing page, independently managing frontend development, testing, and deployment as part of a development partnership for a friend's client.",
      contribution: [
        "Complete frontend implementation",
        "Testing",
        "Deployment",
      ],
      liveUrl: "https://fitness-freaks-swart.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/gym",
      featured: false,
      image: "/projects/fitness-freaks.png",
    },
    {
      title: "TimberCraft",
      category: "Self-Initiated Concept · Carpentry & Craft",
      classification: "Self-Initiated Concept",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Independent Concept & Frontend Development",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "An independently created carpentry business website concept, inspired by a conversation with a friend about his father's woodworking business. It was never commissioned, delivered, or approved by the business.",
      liveUrl: "https://dynamic-carpentery-landing-page-2.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/Carpentery-Landing-Page-2",
      featured: false,
      image: "/projects/timbercraft-hero.png",
    },
    {
      title: "Luna Stars Preschool",
      category: "Template / Demo · Early Education",
      classification: "Template / Demo",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Frontend Template Development",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "A preschool website template built at the request of my friend Lithi, focused on responsive dark-themed UI and program presentation. Not a commissioned client website or implemented for an actual preschool.",
      liveUrl: "https://preschool-dark-v1.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/preschool-dark-v1",
      featured: false,
      image: "/projects/luna-stars-preschool.png",
    },
    // ─── WEB APPLICATIONS & SOFTWARE PRODUCTS ────────────────────────────────────
    {
      title: "Jaya Group ERP — Attendance Management System",
      category: "Institutional ERP Project",
      classification: "Institutional ERP Project",
      projectGroup: "web-app",
      role: "Team Contributor — Core Entities, RBAC & Academic Workflows",
      technologies: ["Next.js", "TypeScript", "Database", "RBAC"],
      description:
        "A centralized ERP system designed for the entire Jaya Group of Institutions across all branches, supporting period-wise attendance, faculty substitutions, and academic administration.",
      caseStudy: {
        overview:
          "A centralized ERP system developed for the entire Jaya Group of Institutions across all branches.",
        purpose:
          "Support structured period-wise attendance, faculty substitutions, holiday and working-day management, student transfer certificates, and class changes.",
        roleAndContributions: [
          "Core entities and relationships",
          "Role-based access control (RBAC), access roles, and controls",
          "Period-wise attendance",
          "Substitutions",
          "Holiday and working-day management",
          "Student transfer certificates",
          "Class changes and CC",
        ],
        technicalStack: "Next.js, TypeScript, database modelling, and RBAC.",
        statusOutcome:
          "Development completed; institutional implementation planned for the next semester.",
      },
      liveUrl: "https://jayaerp.vercel.app/",
      featured: false,
      image: "/projects/jaya-group-erp.png",
    },
    {
      title: "Campus ERP — Faculty Attendance Management Module",
      category: "Collaborative Institutional ERP Module",
      classification: "Collaborative Development Project",
      projectGroup: "web-app",
      status: "In Development & Testing",
      statusPreview: "Collaborative module; not a completed production deployment",
      role: "Core Attendance Rules Design & API/Database Integration Contributor",
      technologies: ["React Native", "Expo", "TypeScript", "Fastify", "PostgreSQL", "Prisma"],
      description:
        "A faculty attendance management module within a wider institutional ERP ecosystem. The repository includes a React Native frontend, Fastify API and PostgreSQL/Prisma data layer. Some frontend workflows remain mock-backed or partially integrated, and the module is still in development and testing.",
      caseStudy: {
        overview:
          "A collaborative faculty attendance module, distinct from the broader Jaya Group ERP project.",
        purpose:
          "Support faculty attendance marking, Class Coordinator oversight, HOD review and Principal read-only governance.",
        roleAndContributions: [
          "Collaboratively designed core attendance rules, including eight-period scheduling, OD treatment, roster completion and attendance lifecycle.",
          "Contributed PostgreSQL/Prisma repository foundation, authentication setup and frontend API integration.",
          "Worked on attendance, CC, HOD and Principal API adapter foundations.",
        ],
        technicalStack: "React Native, Expo, TypeScript, Fastify, PostgreSQL and Prisma.",
        statusOutcome:
          "In development and testing. The repository contains both API-backed and mock-backed workflows; it is not represented as production-ready.",
      },
      githubUrl: "https://github.com/akashprabhu683/ERP-PVT",
      featured: false,
      image: "/projects/jaya-group-erp.png",
    },
    {
      title: "Medislot — Smart Clinic Appointment & Management Platform",
      category: "Internship Task Project · Healthcare",
      classification: "Internship Task Project",
      projectGroup: "web-app",
      role: "Full Stack Development (Internship Task)",
      technologies: ["React", "Vite", "Express", "Node.js", "Supabase"],
      description:
        "Smart Clinic Appointment and Management Platform developed as an internship task, with a completed functional demo supporting patient, doctor, and admin workflows.",
      caseStudy: {
        overview:
          "A smart clinic appointment and management platform developed as an internship task with dedicated patient, doctor, and admin workflows.",
        purpose:
          "Streamline clinic and service management alongside in-person appointment booking without online payment processing.",
        roleAndContributions: [
          "Implemented patient, doctor, and admin role-based workflows",
          "Built clinic and service management interfaces and appointment scheduling",
          "Integrated Express/Node.js backend APIs with Supabase",
        ],
        technicalStack: "React, Vite, Express, Node.js, and Supabase.",
        statusOutcome: "Completed functional demo (internship task project).",
      },
      liveUrl: "https://medislot-lake.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/medislot",
      featured: false,
      image: "/projects/medislot.png",
    },
    {
      title: "LinguaNest — Language Learning Platform",
      category: "Internship Task Project · EdTech",
      classification: "Internship Task Project",
      projectGroup: "web-app",
      status: "In Progress",
      statusPreview: "In development until final completion and verification",
      role: "Full Stack Development (Internship Task)",
      technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Express", "Supabase"],
      description:
        "A language-learning platform developed as an internship task, supporting 9 languages and 6 learning categories with interactive exercises, progress analytics, gamification, and admin lesson publishing.",
      caseStudy: {
        overview:
          "A full-stack language-learning web application developed as an internship task, supporting 9 languages across 6 learning categories.",
        purpose:
          "Provide structured learning pathways, interactive practice, and administrative lesson publishing in one platform.",
        roleAndContributions: [
          "Implemented learning pathways, matching, and sentence-order exercises",
          "Built progress analytics, gamification, and vocabulary features",
          "Added administrative lesson publishing functionality",
        ],
        technicalStack: "React, Vite, TypeScript, Tailwind CSS, Express, Node.js, and Supabase.",
        statusOutcome: "In development until final completion and verification.",
      },
      githubUrl: "https://github.com/akashprabhu683/linguanest",
      featured: false,
    },
    {
      title: "Stellar72 (formerly known as TalkEase Zyra)",
      category: "Skills Assessment Project · UI Development",
      classification: "Skills Assessment Project",
      projectGroup: "web-app",
      role: "Frontend Contributor · Approx. 35% Frontend (Jan–May 2026)",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      description:
        "Contributed to the Stellar72 platform as part of a practical assessment of frontend development and AI-assisted implementation abilities, evaluated by a friend during January–May 2026 (approximately 35% frontend contribution). The interface uses predefined questions and mapped responses; it is not an AI-powered assistant.",
      caseStudy: {
        overview:
          "Developed in the context of a practical assessment evaluated by a friend (January–May 2026) to evaluate frontend development and AI-assisted UI implementation abilities. Not employment, an internship, a paid client project, or a founder role.",
        purpose:
          "Demonstrate frontend development and AI-assisted UI implementation skills through a conversational-style interface with predefined questions and mapped responses.",
        roleAndContributions: [
          "Contributed approximately 35% of frontend development during January–May 2026.",
          "Implemented responsive UI components and predefined question-and-answer interaction flows.",
          "Used AI-assisted development tools alongside manual review and UI implementation.",
        ],
        technicalStack: "React, TypeScript, and Tailwind CSS.",
        statusOutcome: "Practical skills assessment / interactive UI demonstration.",
      },
      liveUrl: "https://talkease20.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/TalkeaseRepo",
      featured: false,
      image: "/projects/talkease.png",
    },
  ],
  achievements: [
    {
      title: "First Place — DeFi Track, DeFy '26",
      detail: "First Place in the DeFi Track · Team NEURVINCH17",
      description:
        "Secured First Place in the DeFi Track at DeFy '26 as part of Team NEURVINCH17, showcasing innovative solutions in decentralized finance.",
      issuer: "VIT Chennai, in association with BIC and the Office of Student Welfare",
      year: "2026",
      fileSize: "592 KB",
      category: "Hackathon Award",
      featured: true,
      pdfUrl: "/certificates/defy-26.pdf",
      certificateImage: "/certificates/defy-26.jpg",
      metadata: {
        recipient: "Akash Prabhu",
        team: "NEURVINCH17",
        achievement: "First Place in the DeFi Track",
        signatories: [
          "Dr. Sakthivel V — Faculty Coordinator, DeFy 26",
          "Dr. Nisha R — Faculty Coordinator, DeFy 26",
        ],
      },
    },
    {
      title: "Gold Certificate — Assessment on SB-ServiceNow",
      detail: "Gold Category — 98/100 (98.00%) · NSQF Level 5",
      description:
        "Earned Gold certification in the SB-ServiceNow assessment with a score of 98/100, demonstrating competency across five NSQF Level 5 assessment modules.",
      issuer:
        "FutureSkills Prime · IT-ITeS Sector Skills Council Nasscom · Ministry of Electronics & Information Technology, Government of India",
      year: "October 8, 2026",
      fileSize: "559 KB",
      certificateId: "FSP/2026/10/10474473",
      category: "Digital Skilling Certification",
      featured: false,
      pdfUrl: "/certificates/servicenow-gold.pdf",
      certificateImage: "/certificates/servicenow-gold.jpg",
      metadata: {
        candidate: "Akash Prabhu P",
        initiative: "A MeitY–Nasscom Digital Skilling Initiative",
        category: "Gold",
        score: "98/100 (98.00%)",
        assessment: "NSQF Level 5 competency standards",
        signatories: ["Dr. Abhilasha Gaur — CEO, IT-ITeS SSC Nasscom"],
      },
      scorecard: [
        { module: "M001", nsqfLevel: "5", maximum: 20, obtained: 20, percentage: "100.00%" },
        { module: "M002", nsqfLevel: "5", maximum: 22, obtained: 20, percentage: "90.91%" },
        { module: "M003", nsqfLevel: "5", maximum: 20, obtained: 20, percentage: "100.00%" },
        { module: "M004", nsqfLevel: "5", maximum: 18, obtained: 18, percentage: "100.00%" },
        { module: "M005", nsqfLevel: "5", maximum: 20, obtained: 20, percentage: "100.00%" },
      ],
    },
    {
      title: "VYNORAE 2026",
      detail: "Certificate of Contribution — 24-Hour Hackathon",
      issuer: "Jaya Engineering College · Team: Mind Mesh",
      year: "2026",
      fileSize: "428 KB",
      category: "Hackathon",
      featured: false,
      pdfUrl: "/certificates/vynorae-2026.pdf",
      certificateImage: "/certificates/vynorae-2026.jpg",
    },
    {
      title: "INNOVATIA 4.0 / CODECRAFT'25",
      detail: "Paper Powerhouse Presentation",
      issuer: "Sri Sairam Engineering College",
      year: "2025",
      fileSize: "530 KB",
      category: "Paper Presentation",
      featured: false,
      pdfUrl: "/certificates/innovatia-4.pdf",
      certificateImage: "/certificates/innovatia-4.jpg",
    },
    {
      title: "Google Cloud",
      detail: "Prompt Design in Vertex AI Skill Badge",
      issuer: "Google Cloud",
      year: "2026",
      fileSize: "97 KB",
      certificateImage: "/certificates/google-cloud-vertex-ai.png",
      externalUrl:
        "https://www.credly.com/badges/222cc943-dc70-4c55-98c1-b4c58c8c049a/public_url",
      category: "Cloud Credential",
      featured: false,
    },
    {
      title: "SmartBridge · Google Cloud",
      detail: "Google Cloud Generative AI Foundations Workshop",
      issuer: "SmartBridge Educational Services Pvt Ltd",
      year: "2026",
      fileSize: "1.3 MB",
      certificateId: "WS-GCGF-2026-10000",
      category: "Cloud & AI Workshop",
      featured: false,
      pdfUrl: "/certificates/smartbridge-genai-workshop.pdf",
      certificateImage: "/certificates/smartbridge-genai-workshop.png",
    },
    {
      title: "MongoDB",
      detail: "MongoDB Basics for Students",
      issuer: "MongoDB",
      year: "2026",
      fileSize: "738 KB",
      pdfUrl: "/certificates/mongodb-basics.pdf",
      certificateImage: "/certificates/mongodb-basics.png",
      externalUrl:
        "https://www.credly.com/badges/a889505a-3f45-45d8-8e7a-be31fab48370/public_url",
      category: "Database Credential",
      featured: false,
    },
  ],
  contact: {
    email: "akashprabhu0302@gmail.com",
    phone: "+91 95662 31852",
    location: "Tiruvallur, Chennai & nearby areas, Tamil Nadu, India",
    github: "https://github.com/akashprabhu683",
    linkedin: "https://www.linkedin.com/in/akash-daniel-prabhu",
  },
  serviceCategories: [
    {
      title: "Business Websites",
      description:
        "Structured, responsive websites that help small businesses establish a professional digital presence, explain their products and services, and provide clear ways for potential customers to make enquiries.",
      items: [
        {
          title: "Starter Website",
          price: "₹6,999",
          description:
            "A clean, dependable web presence for individuals or small businesses getting online for the first time.",
          idealFor: "Freelancers, consultants, and early-stage businesses",
          features: [
            "Structured sections for services, about & contact",
            "Mobile-first design & accessibility basics",
            "Social links & direct email/phone enquiry path",
          ],
        },
        {
          title: "Business Website",
          price: "₹9,999",
          popular: true,
          description:
            "A multi-page website (up to 4 pages) built to present your business, explain your offerings, build trust, and give visitors clear ways to contact you.",
          idealFor: "Growing small businesses and local brands",
          features: [
            "Up to 4 custom-structured pages",
            "Responsive UI with dark/light or brand styling",
            "SEO metadata, sitemap & performance optimization",
          ],
        },
        {
          title: "Business Plus",
          price: "₹14,999",
          description:
            "An expanded multi-page website (up to 6 pages) for businesses needing deeper service breakdowns or project showcases.",
          idealFor: "Established small businesses and service teams",
          features: [
            "Up to 6 custom-structured pages",
            "Interactive components & structured content",
            "Enhanced SEO setup & analytics-ready structure",
          ],
        },
      ],
    },
    {
      title: "Personal Websites & Improvements",
      description:
        "Focused single-page sites, personal portfolios, and visual upgrades for existing websites.",
      items: [
        {
          title: "Landing Page",
          price: "₹4,999",
          description:
            "A focused, single-page website designed to present your product, service, or campaign clearly and make it easy for interested visitors to contact you.",
          idealFor: "Launches, local services, and focused campaigns",
          features: [
            "Responsive mobile & desktop layout",
            "Clear call-to-action & contact enquiry link",
            "Basic on-page SEO & fast load performance",
          ],
        },
        {
          title: "Personal Portfolio",
          price: "₹5,999",
          description:
            "A tailored portfolio website to highlight your work, credentials, and background for clients or recruiters.",
          idealFor: "Developers, designers, students, and creators",
          features: [
            "Project showcase & resume/CV download support",
            "Clean editorial typography & responsive grid",
            "Direct contact & social profile integration",
          ],
        },
        {
          title: "Website Redesign",
          price: "₹5,999",
          description:
            "Modernize an outdated site with cleaner layout, mobile responsiveness, and improved visual hierarchy.",
          idealFor: "Existing sites needing a fresh, responsive UI",
          features: [
            "Updated responsive layout & modern styling",
            "Improved readability & navigation flow",
            "Cleaner structure & faster frontend delivery",
          ],
        },
      ],
    },
  ],
  serviceDisclaimer:
    "All prices listed above are starting estimates. Complex functionality, third-party integrations, content creation, domain registration, hosting, and ongoing maintenance may be quoted separately based on project scope. Websites can establish a digital presence and support visibility and enquiries, but customer acquisition, enquiry volume, sales, revenue, and business growth are not guaranteed. Technical guidance is available when a business needs it and is agreed as part of the project; ongoing maintenance is a separate service.",
};
