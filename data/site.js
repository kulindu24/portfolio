// ============================================================================
// SITE CONTENT — edit this file to update anything on the portfolio.
// Every page reads from here, so a change here shows up everywhere it's used.
// Icons/glyphs are looked up by the short "icon" key in each page file, so
// this file only ever holds plain text/numbers — no code to break.
// ============================================================================

export const profile = {
  name: "Kulindu Pabasara",
  role: "Software Engineer & Full-Stack Developer",
  eyebrow: "Full-Stack Software Engineer",
  location: "Malabe, Colombo, Sri Lanka",
  residentialLocation: "Matara, Sri Lanka",
  email: "kulindupabasara16@gmail.com",
  phone: "+94 717 717 554",
  phoneHref: "tel:+94717717554",
  cvFile: "/Kulindu_Pabasara_Fullstack.pdf",
  photo: "/HeaderHero.jpg",
  photoBlur:
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAANAAoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDodW1W2sbizlknCoz/AD4XPygdf5Vzk8fnTySKNyuxYEdwTUniceff2EDdGJyfxH+FWYioiQeWnCjtWkVpczkz/9k=",
  heroBio:
    "I help businesses solve real-world challenges by designing and developing scalable software solutions from enterprise applications to AI-powered digital products.",
  aboutBio:
    "Software Engineer with 1.5+ years of industry experience building scalable web applications and enterprise software solutions. Passionate about solving real-world business challenges through clean, efficient code and modern technologies while continuously growing as a developer.",
};

// Flip isAvailable to false when you're not taking on work — every badge,
// status card, and footer stamp across the site follows this one flag.
export const availability = {
  isAvailable: true,
  availableText: "Available for work",
  unavailableText: "Not available right now",
  hireAvailableText: "Available for hire",
  hireUnavailableText: "Currently unavailable",
  contactAvailableTitle: "Available for opportunities",
  contactUnavailableTitle: "Not taking new work right now",
  contactSub: "Freelance & Full-time roles",
};

// Public contact/social links — shown in the footer on every page.
export const social = {
  linkedin: "https://linkedin.com/in/kulindupabasara",
  github: "https://github.com/kulindupr",
  email: "mailto:kulindupabasara16@gmail.com",
  whatsapp: "https://wa.me/94717717554",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
};

// Footer titleblock strip.
export const siteMeta = {
  drawnBy: "K. Pabasara",
  discipline: "Full-Stack Eng.",
  revision: "2026.07",
  totalSheets: 6,
};

export const stats = [
  { value: "1.5+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "2", label: "Companies Worked" },
  { value: "10+", label: "Certifications" },
];

// Home hero ticker.
export const techStackHome = [
  "C# / .NET Core", "ASP.NET Core", "SQL Server", "MongoDB",
  "React.js", "Next.js", "TypeScript", "Node.js",
];

// Services page "Technologies I Work With Daily" ticker.
export const techStackServices = [
  "C# / .NET", "ASP.NET Core", "React.js", "Next.js",
  "Node.js", "JavaScript", "TypeScript", "SQL Server",
  "MongoDB", "Entity Framework", "REST APIs", "Git & Azure",
];

// Sheet index cards on the home page. `icon` is looked up in app/page.js.
export const siteSections = [
  { sheet: "SHEET 02", title: "About", desc: "Stack proficiency, stats, and background.", href: "/about", icon: "about" },
  { sheet: "SHEET 03", title: "Projects", desc: "Leonara, Milan POS, and client builds.", href: "/projects", icon: "projects" },
  { sheet: "SHEET 04", title: "Services", desc: "What's available to hire for.", href: "/services", icon: "services" },
  { sheet: "SHEET 05", title: "Experience", desc: "Role history and timeline.", href: "/experience", icon: "experience" },
  { sheet: "SHEET 06", title: "Contact", desc: "Get in touch about a project.", href: "/contact", icon: "contact" },
];

// About page — skill bars. `icon` is looked up in app/about/page.js.
export const skills = [
  { name: "C# / .NET Core", icon: "csharp", level: 90 },
  { name: "ASP.NET MVC", icon: "dotnet", level: 88 },
  { name: "React.js", icon: "react", level: 85 },
  { name: "Next.js", icon: "nextjs", level: 82 },
  { name: "JavaScript", icon: "javascript", level: 88 },
  { name: "TypeScript", icon: "typescript", level: 75 },
  { name: "SQL Server", icon: "database", level: 85 },
  { name: "MongoDB", icon: "mongodb", level: 78 },
  { name: "Node.js", icon: "nodejs", level: 80 },
  { name: "Python", icon: "python", level: 65 },
  { name: "HTML5 / CSS3", icon: "html5", level: 92 },
  { name: "Git / GitHub", icon: "git", level: 88 },
  { name: "IoT / Arduino", icon: "arduino", level: 60 },
  { name: "SQL / SSMS (Stored Procedures)", icon: "database", level: 85 },
];

// About page — domain expertise panels. `icon` is looked up in app/about/page.js.
export const expertiseAreas = [
  { title: "ERP Systems", icon: "erp", desc: "Healthcare, education and enterprise ERP module development with business workflow automation." },
  { title: "E-Commerce", icon: "ecommerce", desc: "Full-featured e-commerce platforms with product management, order handling and RBAC." },
  { title: "EMR Systems", icon: "emr", desc: "Electronic Medical Records systems to digitize patient data and streamline clinical workflows." },
  { title: "POS Systems", icon: "pos", desc: "Point of Sale systems for retail operations with real-time business management." },
  { title: "AI Integration", icon: "ai", desc: "RAG chatbot development and AI-powered features for modern web applications." },
  { title: "RBAC & Security", icon: "security", desc: "Role-Based Access Control implementation and secure REST API development with JWT." },
  { title: "Mobile App Development", icon: "mobile", desc: "Cross-platform mobile applications with clean UI and integration into backend business systems." },
  { title: "CMS", icon: "cms", desc: "Content Management Systems for publishing, editorial workflows, and structured content delivery." },
  { title: "Windows Applications", icon: "windows", desc: "Desktop applications for Windows built with C# and .NET for internal business tooling." },
  { title: "IoT & Embedded Systems", icon: "iot", desc: "Arduino-based embedded systems and IoT device integration for hardware-connected applications." },
  { title: "Windows Server", icon: "windowsserver", desc: "Windows Server administration and IIS deployment and configuration for hosting enterprise web applications." },
  { title: "AI Agents", icon: "aiagents", desc: "Working with AI coding agents like Claude to boost development efficiency, accuracy, and delivery speed." },
];

export const interests = ["Open Source", "AI & ML", "Gaming", "Reading", "Running", "Travelling", "Riding", "Movie Watching", "Content Creating"];

export const projectCategories = ["All", "Full Stack", "Enterprise", "AI / Full Stack", "Frontend"];

export const projects = [
  {
    id: 1,
    title: "Leonara - E-Commerce Platform",
    category: "Full Stack",
    type: "Client Project (Freelance)",
    period: "Jan 2026 – Present",
    description:
      "A fully customized e-commerce platform developed to support online selling operations with complete business workflows and role-based access management. Includes product management, customer interactions, order handling, and sales-related functionalities.",
    highlights: [
      "Role-based authentication & authorization (RBAC)",
      "Product management, order handling, sales reporting",
      "Customized seller/admin dashboard",
      "REST API integration",
    ],
    tech: ["ASP.NET Core", "C#", "SQL Server", "Entity Framework", "JavaScript", "Bootstrap"],
    demo: "https://leonara-e6bqdtb5g6g5bwdq.canadacentral-01.azurewebsites.net/",
    github: "https://github.com/kulindupr/E-Commerce-Leonara",
  },
  {
    id: 2,
    title: "Milan - POS System for Food City",
    category: "Full Stack",
    type: "Client Project (Freelance)",
    period: "May 2026 – Present",
    description:
      "A full-featured Point of Sale (POS) system developed for retail and food city operations with role-based access control and real-time business management features. Covers sales processing, billing, inventory management, and reporting.",
    highlights: [
      "Sales processing & billing engine",
      "Inventory & supplier management",
      "RBAC for Admin, Cashier, Manager roles",
      "Real-time reporting dashboard",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Authentication", "REST APIs"],
    demo: "https://milan-pos-client.vercel.app/login",
    github: "https://github.com/kulindupr/Milan-Pos",
    image: "/projects/milan-pos.jpg",
  },
  {
    id: 3,
    title: "InternLink AI Assistant",
    category: "AI / Full Stack",
    type: "Academic Project",
    period: "2025",
    description:
      "AI-powered RAG (Retrieval-Augmented Generation) chatbot designed to support an internship management system by guiding undergraduate and graduate students in career development with context-aware responses.",
    highlights: [
      "RAG architecture for intelligent responses",
      "Career guidance & CV advice engine",
      "Job search & skill improvement support",
      "Integrated into full-stack web platform",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Python", "LangChain", "OpenAI"],
    demo: null,
    github: "https://github.com/kulindupr/Ai-Assistant-Rag",
  },
  {
    id: 4,
    title: "EMR System",
    category: "Enterprise",
    type: "Industry Project",
    period: "2024 – 2025",
    description:
      "A comprehensive Electronic Medical Record system designed to digitize patient data, streamline clinical workflows, and improve healthcare delivery efficiency. Developed during tenure at Xenosys Software Solutions.",
    highlights: [
      "Patient data digitization",
      "Clinical workflow automation",
      "Healthcare delivery optimization",
      "Secure medical record management",
    ],
    tech: ["C#", ".NET Core", "SQL Server", "ASP.NET MVC", "Entity Framework"],
    demo: null,
    github: null,
  },
  {
    id: 5,
    title: "ERP Platform Modules",
    category: "Enterprise",
    type: "Industry Project",
    period: "2026 – Present",
    description:
      "Healthcare and education-related ERP modules with business logic implementation, application workflows, and database solutions. Developed at X365 as part of a larger enterprise platform.",
    highlights: [
      "Healthcare ERP modules",
      "Education ERP system",
      "Business workflow automation",
      "Database performance optimization",
    ],
    tech: ["C#", "ASP.NET Core", ".NET Web API", "SQL Server", "Azure"],
    demo: null,
    github: null,
  },
  {
    id: 6,
    title: "Portfolio Website",
    category: "Frontend",
    type: "Personal Project",
    period: "2026",
    description:
      "My personal portfolio website built with Next.js, a drafting-sheet identity with a cyanotype/diazo blueprint theme, dimension-line stat callouts, and a titleblock footer.",
    highlights: [
      "Custom drafting-sheet design system",
      "Cyanotype (dark) / diazo (light) themes",
      "Responsive, CSS-Modules architecture",
      "Optimized performance with Next.js",
    ],
    tech: ["Next.js", "React", "CSS Modules", "JavaScript"],
    demo: "#",
    github: "https://github.com/kulindupr",
  },
  {
    id: 7,
    title: "SL24 CMS - News Content Management System",
    category: "Full Stack",
    type: "Client Project (In Development)",
    period: "2026 – Present",
    description:
      "A full-featured news publishing CMS with a separate admin panel and public website. Covers the complete editorial workflow: rich-text article authoring, image galleries, scheduled publishing, categories/tags, and soft-delete recovery, backed by role-based access for journalists, editors, and managers.",
    highlights: [
      "Rich text article editor with drafts, scheduling & live publishing",
      "Role-based access for journalists, editors and managers",
      "Slug management with duplicate-URL detection",
      "Soft-delete with restore, and a public SEO-optimized site",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "ASP.NET Core", "C#", "SQL Server"],
    demo: null,
    github: null,
  },
  {
    id: 8,
    title: "NEXOS - Multi-Tenant Enterprise Platform",
    category: "Enterprise",
    type: "Personal Project (In Development)",
    period: "2026 – Present",
    description:
      "An enterprise SaaS platform kernel being built from the ground up: multi-tenancy, RBAC, and a unified data layer as the foundation for a future suite of business modules. Currently in early implementation, with tenant management, permissions, and row-level security in place.",
    highlights: [
      "Multi-tenant architecture with Postgres row-level security",
      "RBAC permission matrix with per-tenant roles",
      "Unified data layer via an entity registry",
      "Supabase-backed auth and tenant provisioning",
    ],
    tech: ["Node.js", "Express", "Prisma", "Supabase", "PostgreSQL", "React", "TypeScript", "Vite"],
    demo: null,
    github: null,
  },
];

// Services page — offering panels. `icon` is looked up in app/services/page.js.
export const services = [
  {
    title: "Full-Stack Web Development",
    icon: "fullstack",
    shortDesc: "End-to-end web applications from database to UI",
    desc: "I design and develop complete web applications using modern full-stack technologies. From architecting the database schema to building responsive frontends, I deliver production-ready solutions tailored to your business needs.",
    features: ["ASP.NET Core / .NET Web API backends", "React.js & Next.js frontends", "SQL Server & MongoDB databases", "REST API design & integration", "Authentication & authorization (JWT, RBAC)"],
  },
  {
    title: "Backend & API Engineering",
    icon: "backend",
    shortDesc: "Robust, scalable server-side systems and APIs",
    desc: "Building high-performance backend systems is my specialty. I create clean, maintainable APIs and server-side logic using SOLID principles, clean code practices, and industry-proven design patterns.",
    features: ["RESTful API development", "Entity Framework Core & stored procedures", "Business logic & workflow implementation", "Performance optimization & caching", "Microservices architecture"],
  },
  {
    title: "Database Design & Optimization",
    icon: "database",
    shortDesc: "Efficient schemas, queries and data management",
    desc: "From designing normalized schemas to writing complex stored procedures, I ensure your data layer is fast, secure, and scalable. I work with both relational and NoSQL databases.",
    features: ["SQL Server & MySQL schema design", "MongoDB document modeling", "Query optimization & indexing", "Stored procedures & triggers", "Data migration & transformation"],
  },
  {
    title: "Frontend & UI Development",
    icon: "frontend",
    shortDesc: "Modern, responsive and accessible interfaces",
    desc: "Crafting beautiful, accessible and performant user interfaces using React.js, Next.js and modern CSS. I focus on user experience and pixel-perfect implementation that feels premium.",
    features: ["React.js component development", "Next.js App Router & SSR", "Responsive & mobile-first design", "CSS Modules, Bootstrap & Tailwind", "Performance optimization & SEO"],
  },
  {
    title: "Enterprise System Development",
    icon: "enterprise",
    shortDesc: "ERP, POS, EMR and business-grade solutions",
    desc: "With hands-on experience building ERP, POS, and EMR systems, I understand the complexity of enterprise software. I implement robust business workflows, role-based access, and scalable architectures.",
    features: ["ERP module development", "POS & billing systems", "EMR & healthcare software", "RBAC & permission management", "Business workflow automation"],
  },
  {
    title: "AI Feature Integration",
    icon: "ai",
    shortDesc: "AI-powered features and intelligent systems",
    desc: "Integrating AI capabilities into web applications, from RAG-based chatbots to intelligent recommendation systems. I bridge the gap between modern AI models and practical product features.",
    features: ["RAG chatbot development", "OpenAI / LLM API integration", "Vector database setup", "AI-powered search & recommendations", "MERN + AI stack development"],
  },
];

export const process = [
  { step: "01", title: "Discovery", desc: "Understand your goals, requirements and technical constraints through structured discussions." },
  { step: "02", title: "Planning", desc: "Define the architecture, choose the right stack, and create a detailed implementation roadmap." },
  { step: "03", title: "Development", desc: "Build iteratively with regular check-ins, applying clean code principles and best practices." },
  { step: "04", title: "Testing", desc: "Rigorous testing across unit, integration, and UAT to ensure reliability and quality." },
  { step: "05", title: "Deployment", desc: "Deploy to your preferred environment with CI/CD pipelines, monitoring and documentation." },
  { step: "06", title: "Support", desc: "Ongoing maintenance, bug fixes, and feature enhancements after successful delivery." },
];

export const experience = [
  {
    role: "Software Engineer", company: "X365", period: "January 2026 – Present", duration: "Current", type: "Full-time", current: true,
    bullets: [
      "Developing and maintaining e-commerce platforms and ERP solutions using modern software engineering practices",
      "Contributing to healthcare and education-related ERP modules by implementing business logic, application workflows, and database solutions",
      "Working on full-stack development activities including system design, backend development, API integration, debugging, and continuous improvements",
    ],
    tech: ["C#", "ASP.NET Core", ".NET Web API", "SQL Server", "Windows Server"],
  },
  {
    role: "Associate Software Engineer", company: "Xenosys Software Solution", period: "May 2025 – December 2025", duration: "8 months", type: "Full-time",
    bullets: [
      "Developed and enhanced web applications by implementing new features, improving existing functionalities, and resolving software issues",
      "Contributed to Windows application and e-commerce platform development, including business workflows and user-focused features",
      "Collaborated with the development team to analyze requirements, design solutions, test applications, and deliver reliable software",
    ],
    tech: ["C#", ".NET Core", "ASP.NET MVC", "SQL Server", "JavaScript"],
  },
  {
    role: "Software Engineer Intern", company: "Xenosys Software Solution", period: "November 2024 – May 2025", duration: "6 months", type: "Internship",
    bullets: [
      "Started professional software development experience by learning and applying C#, .NET, ASP.NET Core, and SQL-based application development",
      "Developed and maintained web application features, including frontend implementation, backend logic, and database operations",
      "Gained experience in software development practices including debugging, version control, requirement understanding, and team collaboration",
    ],
    tech: ["C#", "ASP.NET Core", "SQL Server", "Git", "Visual Studio"],
  },
];

export const education = [
  {
    degree: "Bachelor of Science (Honours) in Information Technology",
    specialization: "Specialization in IT",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    period: "2022 – September 2026",
    status: "Expected Graduation: September 2026",
    desc: "Pursuing a degree in Information Technology with strong foundations in software engineering, data structures, algorithms, and system design. Actively applying academic knowledge to real-world projects.",
  },
  {
    degree: "GCE Advanced Level (A/L)",
    specialization: "Technology Stream",
    institution: "Rahula College, Matara",
    period: "2021",
    status: "C, S, S",
    desc: "",
  },
];

export const certifications = [
  { name: "C# Mastering Course for Intermediate Level", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-b97e9c4b-0510-4766-9aae-fde2a2991b43/" },
  { name: "C# Mastering Course for Professional Level", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-f5b3deb5-0c35-41b4-8f5a-0b5e3fc7ad5a/" },
  { name: "JavaScript OOP: Mastering Modern Object-Oriented Programming", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-44dc24c8-0e3a-4e94-9fda-288195abf947/" },
  { name: "Next.js Web Development: Master this Powerful React Framework", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-c7711900-84b0-4739-b716-0697a51b9185/" },
  { name: "Complete JavaScript with HTML5 & CSS3: From Zero to Expert (2024)", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-ab077dda-3cd1-404e-99d2-068b1e3aa89f/" },
  { name: "Next-Gen Web Development: JavaScript & AI Essentials", issuer: "Udemy", url: "https://www.udemy.com/certificate/UC-08b34d85-1fc5-4771-9f7e-f4ebc224bd22/" },
  { name: "Introduction to Amazon Simple Storage Service (S3)", issuer: "AWS Training & Certification", url: "/certs/AWS-S3-Intro.pdf" },
  { name: "AWS SimuLearn: Networking Concepts", issuer: "AWS Training & Certification", url: "/certs/AWS-Networking-Concepts.pdf" },
  { name: "AWS SimuLearn: Connecting VPCs", issuer: "AWS Training & Certification", url: "/certs/AWS-Connecting-VPCs.pdf" },
  { name: "AWS SimuLearn: File Systems in the Cloud", issuer: "AWS Training & Certification", url: "/certs/AWS-File-Systems-Cloud.pdf" },
  { name: "AWS SimuLearn: Highly Available Web Applications", issuer: "AWS Training & Certification", url: "/certs/AWS-Highly-Available-Web-Apps.pdf" },
  { name: "AWS SimuLearn: Auto-Healing and Scaling Applications", issuer: "AWS Training & Certification", url: "/certs/AWS-Auto-Healing-Scaling.pdf" },
  { name: "AWS SimuLearn: Core Security Concepts", issuer: "AWS Training & Certification", url: "/certs/AWS-Core-Security-Concepts.pdf" },
  { name: "AWS SimuLearn: Databases in Practice", issuer: "AWS Training & Certification", url: "/certs/AWS-Databases-in-Practice.pdf" },
];

export const languages = [
  { code: "EN", name: "English", level: "Professional Working Proficiency" },
  { code: "SI", name: "Sinhala", level: "Native / Mother Tongue" },
];
