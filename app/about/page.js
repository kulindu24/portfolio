"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import {
  SiDotnet, SiJavascript, SiTypescript, SiMongodb,
  SiNodedotjs, SiPython, SiGit, SiArduino,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandNextjs, TbRobot } from "react-icons/tb";
import { FaDatabase, FaReact, FaHtml5 } from "react-icons/fa";
import { useEffect, useRef } from "react";
import { profile, availability, stats, skills, expertiseAreas, interests } from "@/data/site";

const skillIcons = {
  csharp: <TbBrandCSharp size={16} />,
  dotnet: <SiDotnet size={16} />,
  react: <FaReact size={16} />,
  nextjs: <TbBrandNextjs size={16} />,
  javascript: <SiJavascript size={16} />,
  typescript: <SiTypescript size={16} />,
  database: <FaDatabase size={16} />,
  mongodb: <SiMongodb size={16} />,
  nodejs: <SiNodedotjs size={16} />,
  python: <SiPython size={16} />,
  html5: <FaHtml5 size={16} />,
  git: <SiGit size={16} />,
  arduino: <SiArduino size={16} />,
  aiagents: <TbRobot size={16} />,
};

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

export default function About() {
  const skillBarsRef = useRef(null);
  const [firstName, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll("[data-level]");
            bars.forEach((bar) => {
              const level = bar.getAttribute("data-level");
              setTimeout(() => { bar.style.width = level + "%"; }, 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (skillBarsRef.current) observer.observe(skillBarsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.hero}>
          <div>
            <div className="eyebrow" style={{ marginBottom: "1.1rem" }}>
              <span className="dot"></span>
              <span className="mono-label">Hello, I&apos;m</span>
            </div>
            <h1 className={`display ${styles.heroName}`}>{firstName}<br />{lastName}</h1>
            <p className={styles.heroRole}>{profile.role}</p>
            <p className={styles.heroBio}>{profile.aboutBio}</p>
            <div className={styles.ctaRow}>
              <a href={profile.cvFile} download className="btn-primary">Download CV</a>
              <Link href="/contact" className="btn-outline">Let&apos;s Talk</Link>
            </div>
            <div className={styles.contactList}>
              <a href={`mailto:${profile.email}`} className={styles.contactItem}>{profile.email}</a>
              <span className={styles.contactItem}>{profile.phone}</span>
              <span className={styles.contactItem}>Current: {profile.location}</span>
              <span className={styles.contactItem}>Residential: {profile.residentialLocation}</span>
            </div>
          </div>

          <div className={`viewport ${styles.heroViewport}`}>
            <span className="tick tl"></span><span className="tick tr"></span><span className="tick bl"></span><span className="tick br"></span>
            <div className={styles.figureStage}>
              <Image
                src={profile.photo}
                alt={profile.name}
                width={420}
                height={520}
                className={styles.heroImage}
                priority
              />
              <span className={styles.badgeAvailable} style={{ color: availability.isAvailable ? "var(--accent)" : "var(--ink-dim)" }}>
                ● {availability.isAvailable ? availability.hireAvailableText : availability.hireUnavailableText}
              </span>
              <span className={styles.badgeExp}>{stats[0].value} yrs exp.</span>
            </div>
            <div className="viewport-caption">
              <span>Fig. 01 - {profile.name}</span>
              <span>Scale 1:1</span>
            </div>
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

        <section className={styles.section} ref={skillBarsRef}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Expertise</span>
            <h2 className={styles.sectionTitle}>Technical Skills</h2>
            <p className={styles.sectionSubtitle}>
              My stack spans the full lifecycle from database design and REST APIs to modern, reactive frontends.
            </p>
          </div>
          <div className={styles.skillsGrid}>
            {skills.map((skill, i) => (
              <div key={i} className={styles.skillItem}>
                <div className={styles.skillMeta}>
                  <span className={styles.skillIcon}>{skillIcons[skill.icon]}</span>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillPercent}>{skill.level}%</span>
                </div>
                <div className={styles.skillTrack}>
                  <div className={styles.skillBar} data-level={skill.level} style={{ width: "0%" }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Domain</span>
            <h2 className={styles.sectionTitle}>Areas of Expertise</h2>
            <p className={styles.sectionSubtitle}>Deep domain knowledge in enterprise systems and product development.</p>
          </div>
          <div className={styles.expertiseGrid}>
            {expertiseAreas.map((item, i) => (
              <div key={i} className={`panel ${styles.expertiseCard}`}>
                <svg className={styles.expertiseGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{expertiseGlyphs[item.icon]}</svg>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Personal</span>
            <h2 className={styles.sectionTitle}>Beyond The Code</h2>
          </div>
          <div className={styles.interestRow}>
            {interests.map((label, i) => (
              <span key={i} className={styles.interestPill}>{label}</span>
            ))}
          </div>
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Ready to build something great?</h2>
          <p className={styles.ctaText}>I&apos;m always open to exciting projects and new opportunities.</p>
          <Link href="/contact" className="btn-primary">Get In Touch →</Link>
        </section>
      </main>

      <Footer sheetNo="02" />
    </div>
  );
}
