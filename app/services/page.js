import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";

const services = [
  {
    title: "Full-Stack Web Development",
    shortDesc: "End-to-end web applications from database to UI",
    desc: "I design and develop complete web applications using modern full-stack technologies. From architecting the database schema to building responsive frontends, I deliver production-ready solutions tailored to your business needs.",
    features: ["ASP.NET Core / .NET Web API backends", "React.js & Next.js frontends", "SQL Server & MongoDB databases", "REST API design & integration", "Authentication & authorization (JWT, RBAC)"],
    glyph: <><rect x="3" y="4" width="18" height="13" rx="1" /><path d="M8 21h8M12 17v4" /></>,
  },
  {
    title: "Backend & API Engineering",
    shortDesc: "Robust, scalable server-side systems and APIs",
    desc: "Building high-performance backend systems is my specialty. I create clean, maintainable APIs and server-side logic using SOLID principles, clean code practices, and industry-proven design patterns.",
    features: ["RESTful API development", "Entity Framework Core & stored procedures", "Business logic & workflow implementation", "Performance optimization & caching", "Microservices architecture"],
    glyph: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5" /></>,
  },
  {
    title: "Database Design & Optimization",
    shortDesc: "Efficient schemas, queries and data management",
    desc: "From designing normalized schemas to writing complex stored procedures, I ensure your data layer is fast, secure, and scalable. I work with both relational and NoSQL databases.",
    features: ["SQL Server & MySQL schema design", "MongoDB document modeling", "Query optimization & indexing", "Stored procedures & triggers", "Data migration & transformation"],
    glyph: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  },
  {
    title: "Frontend & UI Development",
    shortDesc: "Modern, responsive and accessible interfaces",
    desc: "Crafting beautiful, accessible and performant user interfaces using React.js, Next.js and modern CSS. I focus on user experience and pixel-perfect implementation that feels premium.",
    features: ["React.js component development", "Next.js App Router & SSR", "Responsive & mobile-first design", "CSS Modules, Bootstrap & Tailwind", "Performance optimization & SEO"],
    glyph: <><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M3 9h18M9 9v12" /></>,
  },
  {
    title: "Enterprise System Development",
    shortDesc: "ERP, POS, EMR and business-grade solutions",
    desc: "With hands-on experience building ERP, POS, and EMR systems, I understand the complexity of enterprise software. I implement robust business workflows, role-based access, and scalable architectures.",
    features: ["ERP module development", "POS & billing systems", "EMR & healthcare software", "RBAC & permission management", "Business workflow automation"],
    glyph: <><rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  },
  {
    title: "AI Feature Integration",
    shortDesc: "AI-powered features and intelligent systems",
    desc: "Integrating AI capabilities into web applications — from RAG-based chatbots to intelligent recommendation systems. I bridge the gap between modern AI models and practical product features.",
    features: ["RAG chatbot development", "OpenAI / LLM API integration", "Vector database setup", "AI-powered search & recommendations", "MERN + AI stack development"],
    glyph: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v3l6 4M18 8v3l-6 4" /></>,
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "Understand your goals, requirements and technical constraints through structured discussions." },
  { step: "02", title: "Planning", desc: "Define the architecture, choose the right stack, and create a detailed implementation roadmap." },
  { step: "03", title: "Development", desc: "Build iteratively with regular check-ins, applying clean code principles and best practices." },
  { step: "04", title: "Testing", desc: "Rigorous testing — unit, integration, and UAT — to ensure reliability and quality." },
  { step: "05", title: "Deployment", desc: "Deploy to your preferred environment with CI/CD pipelines, monitoring and documentation." },
  { step: "06", title: "Support", desc: "Ongoing maintenance, bug fixes, and feature enhancements after successful delivery." },
];

const techStack = ["C# / .NET", "ASP.NET Core", "React.js", "Next.js", "Node.js", "JavaScript", "TypeScript", "SQL Server", "MongoDB", "Entity Framework", "REST APIs", "Git & Azure"];

export default function Services() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <span className="mono-label">What I Do</span>
          <h1 className={`display ${styles.pageTitle}`}>Services</h1>
          <p className={styles.pageSubtitle}>
            I offer end-to-end software engineering services — from ideation to deployment.
            Whether you need a full-stack web app, a scalable API, or an enterprise system, I&apos;ve got you covered.
          </p>
        </section>

        <section className={styles.servicesGrid}>
          {services.map((service, i) => (
            <div key={i} className={`panel ${styles.serviceCard}`}>
              <svg className={styles.serviceGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{service.glyph}</svg>
              <h2 className={styles.serviceTitle}>{service.title}</h2>
              <p className={styles.serviceShort}>{service.shortDesc}</p>
              <p className={styles.serviceDesc}>{service.desc}</p>
              <ul className={styles.featureList}>
                {service.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.processSection}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">How It Works</span>
            <h2 className={styles.sectionTitle}>My Development Process</h2>
            <p className={styles.sectionSubtitle}>A structured, transparent workflow from initial idea to live product.</p>
          </div>
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <div key={i} className={styles.processCard}>
                <span className={styles.processStep}>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.techBanner}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Tech Stack</span>
            <h2 className={styles.sectionTitle}>Technologies I Work With Daily</h2>
          </div>
          <div className="ticker-wrap">
            <span className="ticker-tag">Stack</span>
            <div className="ticker">
              {[...techStack, ...techStack].map((t, i) => <span key={i}>{t}</span>)}
            </div>
          </div>
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Let&apos;s build something together</h2>
          <p className={styles.ctaText}>Have a project in mind? I&apos;d love to discuss how I can help.</p>
          <Link href="/contact" className="btn-primary">Get a Free Consultation →</Link>
        </section>
      </main>

      <Footer sheetNo="04" />
    </div>
  );
}
