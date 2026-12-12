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
  clientTrust: "09",
  contact: "10",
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
      category: "College ERP · Institutional Initiative",
      projectGroup: "web-app",
      role: "Team Contributor — Core Architecture & Business Logic",
      technologies: ["Next.js", "TypeScript", "Database", "RBAC"],
      description:
        "Institutional college ERP initiative originating through the college incubation program, where the Dean organized the development team to build an attendance and academic administration system.",
      caseStudy: {
        overview:
          "An institutional ERP initiative for Jaya Engineering College, developed by a student team organized under the Dean through the college incubation program.",
        purpose:
          "Support structured period-wise attendance management, faculty substitutions, and academic administration workflows.",
        roleAndContributions: [
          "Core entities and database relationships",
          "Role-based access control (RBAC), access roles, and permissions",
          "Period-wise attendance and faculty substitution workflows",
          "Holiday and working-day management, Student Transfer Certificate (TC) workflows, and class changes",
        ],
        technicalStack: "Next.js, TypeScript, database modelling, and RBAC.",
        statusOutcome:
          "Developed as a team-built institutional ERP initiative. This portfolio entry describes the project work and does not claim institutional deployment or adoption.",
      },
      liveUrl: "https://jayaerp.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/ERP-PVT",
      featured: false,
      image: "/projects/jaya-group-erp.png",
    },
    {
      title: "Medislot — Smart Clinic Appointment & Management Platform",
      category: "Healthcare · Academic Project",
      projectGroup: "web-app",
      role: "Full Stack Development",
      technologies: ["React", "Vite", "Express", "Node.js", "Supabase"],
      description:
        "Smart clinic appointment and management platform supporting patient, doctor, and admin workflows with role-based access and in-person appointment scheduling.",
      caseStudy: {
        overview:
          "A smart clinic appointment and management platform built as an academic project with dedicated patient, doctor, and admin workflows.",
        purpose:
          "Streamline clinic and service management alongside in-person appointment booking without online payment processing.",
        roleAndContributions: [
          "Implemented patient, doctor, and admin role-based workflows",
          "Built clinic and service management interfaces and appointment scheduling",
          "Integrated Express/Node.js backend APIs with Supabase",
        ],
        technicalStack: "React, Vite, Express, Node.js, and Supabase.",
        statusOutcome: "Academic project / functional demo.",
      },
      liveUrl: "https://medislot-lake.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/medislot",
      featured: false,
      image: "/projects/medislot.png",
    },
    {
      title: "LinguaNest — Language Learning Platform",
      category: "EdTech · Full Stack Application",
      projectGroup: "web-app",
      status: "In Progress",
      statusPreview: "In active development",
      role: "Full Stack Development",
      technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Express", "Supabase"],
      description:
        "Full-stack language-learning web application supporting 9 languages and 6 learning categories with interactive exercises, progress analytics, gamification, and admin lesson publishing.",
      caseStudy: {
        overview:
          "A full-stack language-learning web application supporting 9 languages across 6 learning categories.",
        purpose:
          "Provide structured learning pathways, interactive practice, and administrative lesson publishing in one platform.",
        roleAndContributions: [
          "Implemented learning pathways, matching, and sentence-order exercises",
          "Built progress analytics, gamification, and vocabulary features",
          "Added administrative lesson publishing functionality",
        ],
        technicalStack: "React, Vite, TypeScript, Tailwind CSS, Express, Node.js, and Supabase.",
        statusOutcome: "In progress.",
      },
      githubUrl: "https://github.com/akashprabhu683/linguanest",
      featured: false,
    },
    {
      title: "Stellar72 (formerly known as TalkEase Zyra)",
      category: "UI Development · Interactive Web Application",
      projectGroup: "web-app",
      role: "Frontend Contributor · Approximately 35% of frontend work",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      description:
        "A conversational-style web interface for Stellar72 (formerly TalkEase Zyra), a project founded and owned by my friend. I contributed approximately 35% of the frontend work as a team member. The interface uses predefined questions and mapped responses; it is not a live AI-powered assistant.",
      caseStudy: {
        overview:
          "A team-developed web interface for presenting business information through predefined questions and mapped responses. Stellar72 (formerly TalkEase Zyra) was founded and is owned by my friend; my role was as a frontend contributor, not founder or owner.",
        purpose:
          "Demonstrate frontend development and UI implementation skills through an interactive, chatbot-style experience.",
        roleAndContributions: [
          "Contributed to the frontend implementation and responsive interface as part of the development team (approximately 35% of the frontend work).",
          "Contributed to the predefined question-and-answer interaction flow.",
          "Worked on the interface that presents predefined questions and their mapped responses; it does not generate AI responses.",
          "Used AI-assisted development tools to accelerate UI implementation.",
        ],
        technicalStack: "React, TypeScript, and Tailwind CSS.",
        statusOutcome: "Interactive UI demonstration.",
      },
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
    location: "Serving Tiruvallur, Chennai & nearby areas, Tamil Nadu, India",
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
    "All prices listed above are starting estimates. Complex functionality, third-party integrations, content creation, domain registration, hosting, and ongoing maintenance may be quoted separately based on project scope. Websites can establish a digital presence and support visibility and enquiries, but customer acquisition, enquiry volume, sales, revenue, and business growth are not guaranteed. Technical guidance is available when a business needs it and is agreed as part of the project; ongoing maintenance is a separate service.",
};
