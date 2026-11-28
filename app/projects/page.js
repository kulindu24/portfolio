"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectRecord from "../components/ProjectRecord";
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
          <h1 className={`display ${styles.pageTitle}`}>Featured Projects</h1>
          <p className={styles.pageSubtitle}>
            A curated showcase of realworld projects from enterprise ERP systems to AI-powered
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
            <ProjectRecord key={project.id} project={project} variant="full" />
          ))}
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Have a project in mind?</h2>
          <p className={styles.ctaText}>Let&apos;s collaborate and turn your idea into reality.</p>
          <a href="/contact" className="btn-primary">Start a Conversation</a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
