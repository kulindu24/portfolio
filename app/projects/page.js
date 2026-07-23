"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Leonara — E-Commerce Platform",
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
    title: "Milan — POS System for Food City",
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
      "My personal portfolio website built with Next.js — a drafting-sheet identity with a cyanotype/diazo blueprint theme, dimension-line stat callouts, and a titleblock footer.",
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
];

const categories = ["All", "Full Stack", "Enterprise", "AI / Full Stack", "Frontend"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <span className="mono-label">Portfolio</span>
          <h1 className={`display ${styles.pageTitle}`}>Featured Projects</h1>
          <p className={styles.pageSubtitle}>
            A curated showcase of real-world projects — from enterprise ERP systems to AI-powered
            chatbots and full-stack e-commerce platforms.
          </p>

          <div className={styles.filterTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterTab} ${active === cat ? styles.filterTabActive : ""}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className={styles.projectsGrid}>
          {filtered.map((project) => (
            <article key={project.id} className={`panel ${styles.projectCard}`}>
              <div className={styles.cardTop}>
                <span className={styles.dwgCode}>DWG-{String(project.id).padStart(2, "0")}</span>
                <div className={styles.cardMeta}>
                  <span className="mono-label">{project.category}</span>
                  <span className={styles.projectType}>{project.type}</span>
                </div>
              </div>

              <h2 className={styles.projectTitle}>{project.title}</h2>
              <p className={styles.projectPeriod}>{project.period}</p>
              <p className={styles.projectDesc}>{project.description}</p>

              <ul className={styles.highlights}>
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div className={styles.techRow}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
              </div>

              <div className={styles.cardActions}>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">Live Demo</a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="stamp-btn">GitHub</a>
                )}
                {!project.demo && !project.github && (
                  <span className={styles.privateTag}>Private / Internal</span>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Have a project in mind?</h2>
          <p className={styles.ctaText}>Let&apos;s collaborate and turn your idea into reality.</p>
          <a href="/contact" className="btn-primary">Start a Conversation →</a>
        </section>
      </main>

      <Footer sheetNo="03" />
    </div>
  );
}
