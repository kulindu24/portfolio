"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { profile, availability, stats, skills, expertiseAreas, interests, experience, projects } from "@/data/site";

const expertiseGlyphs = {
  erp: <><rect x="5" y="3" width="14" height="18" /><path d="M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1" /></>,
  ecommerce: <><path d="M3 4h2l2 10h11l2-7H6" /><circle cx="9" cy="18" r="1.4" /><circle cx="17" cy="18" r="1.4" /></>,
  emr: <><rect x="9" y="3" width="6" height="18" /><rect x="3" y="9" width="18" height="6" /></>,
  pos: <><path d="M3 9l1-5h16l1 5" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></>,
  ai: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v3l6 4M18 8v3l-6 4" /></>,
  security: <><rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  mobile: <><rect x="7" y="2" width="10" height="20" rx="1.5" /><path d="M11 18h2" /></>,
  cms: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18M8 4v16" /></>,
  windows: <><rect x="3" y="4" width="8" height="8" /><rect x="13" y="4" width="8" height="8" /><rect x="3" y="14" width="8" height="6" /><rect x="13" y="14" width="8" height="6" /></>,
  iot: <><rect x="7" y="7" width="10" height="10" rx="1" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  windowsserver: <><rect x="4" y="3" width="16" height="6" rx="1" /><rect x="4" y="15" width="16" height="6" rx="1" /><circle cx="7.5" cy="6" r="0.6" fill="currentColor" /><circle cx="7.5" cy="18" r="0.6" fill="currentColor" /></>,
  aiagents: <><rect x="5" y="7" width="14" height="10" rx="2" /><circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="15" cy="12" r="1" fill="currentColor" /><path d="M12 7V4M9 4h6" /></>,
};

// Domains backed by a specific, listed shipped project — read heavier below.
const shippedDomains = new Set(["erp", "ecommerce", "emr", "pos", "ai", "security", "cms"]);

// Skills grouped by engineering domain (derived from the flat `skills` list, not new data).
const skillDomains = [
  { name: "Frontend", keys: ["react", "nextjs", "javascript", "typescript", "html5"] },
  { name: "Backend", keys: ["csharp", "dotnet", "nodejs"] },
  { name: "Databases", keys: ["database", "mongodb"] },
  { name: "AI Integration", keys: ["python"] },
  { name: "Embedded & IoT", keys: ["arduino"] },
  { name: "Tools & Workflow", keys: ["git"] },
];

// A skill counts as "used in production" only if it (or its direct family) appears
// in a real experience/project tech array — computed once against the actual data.
const allTech = [...experience.flatMap((e) => e.tech), ...projects.flatMap((p) => p.tech)].map((t) => t.toLowerCase());
function hasEvidence(skillName) {
  const needle = skillName.toLowerCase();
  if (needle.includes("sql")) return allTech.some((t) => t.includes("sql server"));
  return allTech.some((t) => needle.includes(t) || t.includes(needle.split(" ")[0].replace(/[^a-z0-9]/g, "")));
}

export default function About() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <h1 className={`display ${styles.pageTitle}`}>About</h1>
          <p className={styles.pageSubtitle}>{profile.aboutBio}</p>

          <div className={styles.factsRow}>
            <span className={`status-badge ${availability.isAvailable ? "is-live" : "is-muted"}`}>
              <span className="dot"></span>
              {availability.isAvailable ? availability.hireAvailableText : availability.hireUnavailableText}
            </span>
            <a href={`mailto:${profile.email}`} className={styles.factLink}>{profile.email}</a>
            <span className={styles.fact}>{profile.location}</span>
          </div>

          <div className={styles.ctaRow}>
            <a href={profile.cvFile} download className="btn-primary">Download CV</a>
            <Link href="/contact" className="btn-outline">Let&apos;s Talk</Link>
          </div>
        </section>

        <section className={styles.statsRow}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-callout">
              <span className="num">{stat.value}</span>
              <span className="lbl">{stat.label}</span>
            </div>
          ))}
        </section>

        <section className={`record ${styles.philosophy}`}>
          <h2 className="section-title">Working Philosophy</h2>
          <p>
            I work backend-first: most of what I build is enterprise software — ERP, EMR, POS, e-commerce —
            where the business logic and access control have to be right before anything else. I default to
            role-based access control, clean API boundaries, and SOLID structure, then build the interface on
            top of that. I&apos;d rather ship something smaller that&apos;s correct than something large that isn&apos;t.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-lede">Grouped by domain, with evidence from real experience and projects — not self-rated percentages.</p>
          <div className={styles.domainsGrid}>
            {skillDomains.map((domain) => {
              const domainSkills = skills.filter((s) => domain.keys.includes(s.icon));
              if (domainSkills.length === 0) return null;
              return (
                <div key={domain.name} className="domain-group">
                  <h3>{domain.name}</h3>
                  <div className="chip-row">
                    {domainSkills.map((s) => (
                      <span key={s.name} className="chip">
                        {s.name}
                        <span className="evidence">{hasEvidence(s.name) ? "Used in production" : "Familiar"}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className="section-title">Areas of Expertise</h2>
          <p className="section-lede">Domain knowledge — highlighted entries are backed by a specific shipped project.</p>
          <div className={styles.expertiseGrid}>
            {expertiseAreas.map((item, i) => (
              <div key={i} className={`record ${shippedDomains.has(item.icon) ? "is-live" : ""} ${styles.expertiseCard}`}>
                <svg className={styles.expertiseGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{expertiseGlyphs[item.icon]}</svg>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                {shippedDomains.has(item.icon) && <span className={styles.linkedTag}>Linked project</span>}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className="section-title">Beyond the Code</h2>
          <div className={styles.interestRow}>
            {interests.map((label, i) => (
              <span key={i} className={styles.interestPill}>{label}</span>
            ))}
          </div>
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Ready to build something great?</h2>
          <p className={styles.ctaText}>I&apos;m always open to exciting projects and new opportunities.</p>
          <Link href="/contact" className="btn-primary">Get In Touch</Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
