"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { useState } from "react";
import { projects, projectCategories } from "@/data/site";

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
            {projectCategories.map((cat) => (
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
