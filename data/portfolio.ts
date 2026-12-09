export interface Project {
  title: string;
  category: string;
  projectGroup?: "business-demo" | "web-app";
  isDemo?: boolean;
  technologies?: string[];
  event?: string;
  role?: string;
  status?: string;
  statusPreview?: string;
  description?: string;
  contribution?: string[];
  liveUrl?: string;
  storefrontUrl?: string;
  adminUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  image?: string;
}

export interface Achievement {
  title: string;
  detail: string;
  issuer: string;
  year: string;
  fileSize?: string;
  pdfUrl?: string;
  certificateImage?: string;
  externalUrl?: string;
  certificateId?: string;
  featured?: boolean;
  category?: string;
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
  achievements: "06",
  process: "07",
  resume: "08",
  contact: "09",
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
    "Building modern, responsive websites for small businesses and professionals. Based in Chennai, Tamil Nadu and available for freelance projects.",
  siteUrl: siteUrl,
  photo: "/images/akash-prabhu.jpg",
  resumeUrl: "/documents/Akash_Prabhu_Resume.pdf",
  cvUrl: "/documents/Akash_Prabhu_CV.pdf",
  about: {
    photo: "/images/akash-prabhu.jpg",
    paragraphs: [
      "I'm a Chennai-based Computer Science and Engineering student and frontend-focused full-stack developer. I build clean, responsive websites for small businesses, independent professionals, and founders.",
      "I work primarily with React, Next.js, TypeScript, and Tailwind CSS, with experience in Node.js, REST APIs, and databases. I focus on practical solutions, maintainable code, and user-friendly experiences.",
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
      title: "Backend and Databases",
      items: [
        { name: "Python", iconName: "python" },
        { name: "FastAPI", iconName: "api" },
        { name: "Node.js", iconName: "nodejs" },
        { name: "Fastify", iconName: "api" },
        { name: "Firebase", iconName: "database" },
        { name: "Firestore", iconName: "database" },
        { name: "PostgreSQL", iconName: "postgresql" },
        { name: "Supabase", iconName: "database" },
      ],
    },
    {
      title: "Programming and Development Practices",
      items: [
        { name: "C", iconName: "" },
        { name: "C++", iconName: "" },
        { name: "AI-assisted development", iconName: "ai" },
        { name: "Code comprehension and modification", iconName: "" },
        { name: "Debugging", iconName: "" },
        { name: "API integration", iconName: "api" },
        { name: "Functional testing", iconName: "" },
      ],
    },
  ],
  experience: [
    {
      role: "Web Development Contributor",
      company: "Stellar72",
      period: "January 2026 – May 2026",
      location: "Chennai, India",
      highlights: [
        "Participated in client meetings, requirements gathering and product planning.",
        "Contributed approximately 35% of the frontend development work across three client projects.",
        "Conducted functional testing and collaborated with the founder on project delivery.",
      ],
    },
    {
      role: "UI Design & Testing Contributor",
      company: "Colab IDE",
      location: "Remote | Collaborative Project",
      highlights: [
        "Used AI-assisted tools to generate UI design concepts.",
        "Contributed to frontend design decisions.",
        "Tested the interface and provided feedback on the user experience.",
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
      title: "EMS — Ecommerce Management System",
      category: "E-commerce / Full Stack Application",
      role: "Backend & Firebase Integration",
      description:
        "A collaborative click-and-collect ecommerce system featuring a customer storefront, an administrative order-management panel, and Android WebView applications. It supports live inventory, customer ordering, order-status tracking, and pickup verification using Firebase services. Customers place orders online and complete payment in person; online payment processing is not supported.",
      contribution: [
        "Contributed to the technical development of the project as part of the development team.",
        "Worked on backend-related functionality, Firebase integration and deployment-related tasks.",
        "Supported Cloud Firestore data modelling for inventory and order management.",
        "Assisted with Firebase Cloud Functions and Firebase Authentication integration.",
      ],
      storefrontUrl: "https://ecommerce-storefront-client.vercel.app/",
      adminUrl: "https://ems-admin-panel-provider.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/EMS",
      featured: true,
      image: "/projects/ems.png",
    },
    // ─── BUSINESS WEBSITES & DIGITAL EXPERIENCES (CONCEPT / DEMO) ────────────────
    {
      title: "Gurukula Tuition",
      category: "Education · Concept / Demo",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Frontend Development",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "Concept website for a local tutoring institute featuring structured course information, responsive layouts, and clear parent/student enquiry paths.",
      liveUrl: "https://gurukula-tuition.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/gurukula-tuition",
      featured: false,
      image: "/projects/gurukula-tuition.png",
    },
    {
      title: "Fitness Freaks",
      category: "Fitness · Concept / Demo",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Frontend Development",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      description:
        "Concept gym and fitness landing page interface with responsive layouts, workout plan showcases, and clean visual styling.",
      liveUrl: "https://fitness-freaks-swart.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/gym",
      featured: false,
      image: "/projects/fitness-freaks.png",
    },
    {
      title: "TimberCraft",
      category: "Carpentry & Craft · Concept / Demo",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Frontend Development",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "Concept landing page for a carpentry and woodworking business, focused on service presentation, visual hierarchy, and mobile responsiveness.",
      liveUrl: "https://dynamic-carpentery-landing-page-2.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/Carpentery-Landing-Page-2",
      featured: false,
      image: "/projects/timbercraft-hero.png",
    },
    {
      title: "Luna Stars Preschool",
      category: "Early Education · Concept / Demo",
      projectGroup: "business-demo",
      isDemo: true,
      role: "Frontend Development",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      description:
        "Concept website for a preschool presenting programs, admissions overview, and responsive dark-themed UI.",
      liveUrl: "https://preschool-dark-v1.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/preschool-dark-v1",
      featured: false,
      image: "/projects/luna-stars-preschool.png",
    },
    // ─── WEB APPLICATIONS & SOFTWARE PRODUCTS ────────────────────────────────────
    {
      title: "Jaya Group ERP — Attendance Management System",
      category: "College ERP · Collaborative",
      projectGroup: "web-app",
      role: "Core Architecture & Business Logic",
      technologies: ["Next.js", "TypeScript", "Database", "RBAC"],
      description:
        "Collaborative ERP attendance management system for Jaya Engineering College. Contributed substantially to core system architecture and business logic, including entity relationships, RBAC, period-wise attendance, substitutions, holidays, student TC, class changes, and academic administration workflows.",
      contribution: [
        "Designed and refined core entities, relationships, role-based access controls, and permission boundaries.",
        "Implemented academic workflows for period-wise attendance, faculty substitutions, holidays and working days.",
        "Worked on student transfer-certificate and class-change workflows, including related administrative controls.",
      ],
      liveUrl: "https://jayaerp.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/ERP-PVT",
      featured: false,
      image: "/projects/jaya-group-erp.png",
    },
    {
      title: "Medislot — Smart Clinic Appointment & Management Platform",
      category: "Healthcare · Full Stack",
      projectGroup: "web-app",
      role: "Full Stack Development",
      technologies: ["Next.js", "TypeScript", "Database", "Authentication"],
      description:
        "Smart clinic appointment and management platform supporting frontend interfaces, backend workflows, database integration, authentication, role-based access, and appointment-management capabilities.",
      contribution: [
        "Built and refined patient, doctor and administrator profile workflows with role-aware access.",
        "Worked on appointment-management flows, clinic/service configuration and patient profile history.",
        "Fixed API response-handling issues and added backend test coverage for profile-related behavior.",
      ],
      liveUrl: "https://medislot-lake.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/medislot",
      featured: false,
      image: "/projects/medislot.png",
    },
    {
      title: "Thangam Stores — E-commerce Storefront",
      category: "Retail E-commerce · Collaborative",
      projectGroup: "web-app",
      role: "Backend & Firebase Integration",
      technologies: ["Next.js", "Firebase", "Firestore", "Tailwind CSS"],
      description:
        "Retail e-commerce storefront supporting live inventory, customer ordering, and order-status tracking. Uses in-person and click-and-collect arrangements without online payment processing.",
      contribution: [
        "Contributed to backend functionality and Firebase integration across the storefront and management experience.",
        "Supported Firestore data modelling for inventory and order-management workflows.",
      ],
      liveUrl: "https://ecommerce-storefront-client.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/EMS",
      featured: false,
      image: "/projects/ems-storefront.png",
    },
    {
      title: "LinguaNest — Language Learning Platform",
      category: "EdTech · Web Application",
      projectGroup: "web-app",
      status: "In Progress",
      statusPreview: "In active development",
      role: "Frontend & Platform Development",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      description:
        "Language-learning platform designed around structured lessons, multi-language support, and interactive learning workflows. Currently under development and not yet published as a production deployment.",
      contribution: [
        "Developing the learning experience, curriculum navigation and interactive lesson workflows.",
        "Building multilingual learning content and progress-oriented learner experiences.",
        "Working across frontend and platform features while the product remains in active development.",
      ],
      githubUrl: "https://github.com/akashprabhu683/linguanest",
      featured: false,
    },
    {
      title: "TalkEase — Collaborative Product Development",
      category: "Collaborative Product · Frontend",
      projectGroup: "web-app",
      statusPreview: "Project contribution completed",
      role: "Frontend Contributor (~35%, Jan–May 2026)",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      description:
        "Collaborative software product where I worked as a frontend contributor, delivering approximately 35% of the frontend implementation and UI workflows between January and May 2026.",
      contribution: [
        "Contributed approximately 35% of the frontend implementation as a team member, not as the product founder.",
        "Worked on interface components and user-facing workflows from January to May 2026.",
      ],
      liveUrl: "https://talkease20.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/TalkeaseRepo",
      featured: false,
      image: "/projects/talkease.png",
    },
  ],
  achievements: [
    {
      title: "DEFY'26",
      detail: "First Place — DeFi Track",
      issuer: "VIT Chennai",
      year: "2026",
      fileSize: "592 KB",
      category: "Hackathon Award",
      featured: true,
      pdfUrl: "/certificates/defy-26.pdf",
      certificateImage: "/certificates/defy-26.jpg",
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
      title: "ServiceNow",
      detail: "Gold Category — 98%",
      issuer: "NASSCOM IT-ITeS Sector Skills Council",
      year: "2026",
      fileSize: "559 KB",
      certificateId: "FSP/2026/10/10474473",
      category: "Professional Certification",
      featured: false,
      pdfUrl: "/certificates/servicenow-gold.pdf",
      certificateImage: "/certificates/servicenow-gold.jpg",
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
    location: "Chennai, Tamil Nadu, India",
    github: "https://github.com/akashprabhu683",
    linkedin: "https://www.linkedin.com/in/akash-daniel-prabhu",
  },
  serviceCategories: [
    {
      title: "Business Websites",
      description:
        "Structured, responsive websites designed to help small businesses establish credibility and generate enquiries.",
      items: [
        {
          title: "Starter Website",
          price: "₹4,999",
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
          price: "₹7,999",
          popular: true,
          description:
            "A multi-page website (up to 4 pages) built to showcase your offerings, build trust, and convert visitors.",
          idealFor: "Growing small businesses and local brands",
          features: [
            "Up to 4 custom-structured pages",
            "Responsive UI with dark/light or brand styling",
            "SEO metadata, sitemap & performance optimization",
          ],
        },
        {
          title: "Business Plus",
          price: "₹11,999",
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
          price: "₹3,999",
          description:
            "A focused, single-page website designed to present your product, service, or campaign clearly and drive enquiries.",
          idealFor: "Launches, local services, and focused campaigns",
          features: [
            "Responsive mobile & desktop layout",
            "Clear call-to-action & contact enquiry link",
            "Basic on-page SEO & fast load performance",
          ],
        },
        {
          title: "Personal Portfolio",
          price: "₹3,999",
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
          price: "₹4,999",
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
    "All prices listed above are starting estimates. Complex functionality, third-party integrations, content creation, domain registration, hosting, and ongoing maintenance may be quoted separately based on project scope.",
};
