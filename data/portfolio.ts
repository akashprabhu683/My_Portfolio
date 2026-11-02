export interface Project {
  title: string;
  category: string;
  event?: string;
  role?: string;
  status?: string;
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

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://akashprabhu-portfolio.vercel.app";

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
    "I am a Computer Science and Engineering student focused on web development with modern frontend technologies like React and Next.js, while actively expanding my backend, API, and database skills through practical software projects.",
  siteUrl: siteUrl,
  photo: "/images/akash-prabhu.jpg",
  resumeUrl: "/documents/Akash_Prabhu_Resume.pdf",
  cvUrl: "/documents/Akash_Prabhu_CV.pdf",
  about: {
    photo: "/images/akash-prabhu.jpg",
    paragraphs: [
      "I am a Computer Science and Engineering student at Jaya Engineering College, affiliated with Anna University (2024–2028). My primary focus is frontend development using React, Next.js, and TypeScript, while building practical experience with backend services, REST APIs, Firebase, and databases through collaborative software projects.",
      "My primary focus is on frontend development, building clean, responsive interfaces with HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS, and Next.js. I have gained practical experience collaborating on team projects and hackathons, where I value clean structure, version control with Git and GitHub, and turning ideas into usable software.",
      "To complement my frontend background, I am actively expanding into backend development, REST APIs, and database integration through hands-on project work. I also incorporate AI-assisted development tools into my daily workflow to boost productivity—focusing on carefully understanding, reviewing, modifying, and debugging code.",
      "Looking forward, I enjoy exploring emerging AI-related technologies and continue strengthening both sides of the stack by building real-world applications.",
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
    // ─── OTHER PROJECTS ──────────────────────────────────────────────────────────
    {
      title: "Privacy Leak Detector",
      category: "AI-Assisted Privacy / Web Application",
      event: "VYNORAE 2026 — 24-Hour Hackathon",
      description:
        "A privacy-focused application designed to identify sensitive information in messages before users share them.",
      contribution: [
        "Worked on integrating AI functionality into the application.",
        "Worked with deterministic privacy detection models and regex-based detection.",
        "Tested detection models using a test dataset.",
        "Helped integrate the frontend, backend and detection functionality.",
        "Took responsibility for bringing the different application components together.",
      ],
      liveUrl: "https://privacy-leak-detector.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/Privacy-Leak-Detector",
      featured: false,
      image: "/projects/privacy-leak-detector.png",
    },
    {
      title: "College Attendance Management Module",
      category: "College ERP / Attendance Management",
      role: "Backend & Database Development",
      status: "In Development",
      description:
        "An attendance management module under development for Jaya Engineering College. Designed to support faculty attendance entry, timetable-based period tracking, role-based access for faculty and department administrators, and attendance reporting. The project focuses on a single-college implementation rather than a multi-institution SaaS platform.",
      featured: false,
    },
    {
      title: "Premium Tuition",
      category: "Frontend Project",
      role: "Frontend Development",
      description:
        "Responsive website interface built for a local educational tutoring institute using HTML, CSS, and modern responsive design principles.",
      liveUrl: "https://premium-tuition.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/lee-rep",
      featured: false,
      image: "/projects/premium-tuition.png",
    },
    {
      title: "Fitness Freaks",
      category: "Frontend Project",
      role: "Frontend Development",
      description:
        "Modern gym and fitness landing page interface with responsive layouts, workout plan showcases, and clean visual styling.",
      liveUrl: "https://fitness-freaks-swart.vercel.app/",
      githubUrl: "https://github.com/akashprabhu683/gym",
      featured: false,
      image: "/projects/fitness-freaks.png",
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
};
