"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import {
  SiDotnet, SiJavascript, SiTypescript, SiMongodb,
  SiNodedotjs, SiPython, SiGit,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandNextjs } from "react-icons/tb";
import { FaDatabase, FaReact, FaHtml5 } from "react-icons/fa";
import { useEffect, useRef } from "react";

const skills = [
  { name: "C# / .NET Core", icon: <TbBrandCSharp size={16} />, level: 90 },
  { name: "ASP.NET MVC", icon: <SiDotnet size={16} />, level: 88 },
  { name: "React.js", icon: <FaReact size={16} />, level: 85 },
  { name: "Next.js", icon: <TbBrandNextjs size={16} />, level: 82 },
  { name: "JavaScript", icon: <SiJavascript size={16} />, level: 88 },
  { name: "TypeScript", icon: <SiTypescript size={16} />, level: 75 },
  { name: "SQL Server", icon: <FaDatabase size={16} />, level: 85 },
  { name: "MongoDB", icon: <SiMongodb size={16} />, level: 78 },
  { name: "Node.js", icon: <SiNodedotjs size={16} />, level: 80 },
  { name: "Python", icon: <SiPython size={16} />, level: 65 },
  { name: "HTML5 / CSS3", icon: <FaHtml5 size={16} />, level: 92 },
  { name: "Git / GitHub", icon: <SiGit size={16} />, level: 88 },
];

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "3", label: "Companies Worked" },
  { value: "4", label: "Certifications" },
];

const interests = ["Open Source", "AI & ML", "Gaming", "Reading", "Running", "Travelling"];

const expertiseAreas = [
  { title: "ERP Systems", desc: "Healthcare, education and enterprise ERP module development with business workflow automation.",
    glyph: <><rect x="5" y="3" width="14" height="18" /><path d="M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1" /></> },
  { title: "E-Commerce", desc: "Full-featured e-commerce platforms with product management, order handling and RBAC.",
    glyph: <><path d="M3 4h2l2 10h11l2-7H6" /><circle cx="9" cy="18" r="1.4" /><circle cx="17" cy="18" r="1.4" /></> },
  { title: "EMR Systems", desc: "Electronic Medical Records systems to digitize patient data and streamline clinical workflows.",
    glyph: <><rect x="9" y="3" width="6" height="18" /><rect x="3" y="9" width="18" height="6" /></> },
  { title: "POS Systems", desc: "Point of Sale systems for retail operations with real-time business management.",
    glyph: <><path d="M3 9l1-5h16l1 5" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></> },
  { title: "AI Integration", desc: "RAG chatbot development and AI-powered features for modern web applications.",
    glyph: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v3l6 4M18 8v3l-6 4" /></> },
  { title: "RBAC & Security", desc: "Role-Based Access Control implementation and secure REST API development with JWT.",
    glyph: <><rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></> },
];

export default function About() {
  const skillBarsRef = useRef(null);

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
            <h1 className={`display ${styles.heroName}`}>Kulindu<br />Pabasara</h1>
            <p className={styles.heroRole}>Software Engineer &amp; Full-Stack Developer</p>
            <p className={styles.heroBio}>
              Software Engineer with <b>2 years</b> of industry experience designing, developing, and
              maintaining scalable web applications and software solutions. Currently completing a
              <b> BSc (Hons) in IT at SLIIT</b>, graduating September 2026. Passionate about clean
              code, system performance, and collaborative engineering.
            </p>
            <div className={styles.ctaRow}>
              <a href="/Kulindu_Pabasara_Fullstack.pdf" download className="btn-primary">Download CV</a>
              <Link href="/contact" className="btn-outline">Let&apos;s Talk</Link>
            </div>
            <div className={styles.contactList}>
              <a href="mailto:kulindupabasara16@gmail.com" className={styles.contactItem}>kulindupabasara16@gmail.com</a>
              <span className={styles.contactItem}>+94 717 717 554</span>
              <span className={styles.contactItem}>Malabe, Colombo, Sri Lanka</span>
            </div>
          </div>

          <div className={`viewport ${styles.heroViewport}`}>
            <span className="tick tl"></span><span className="tick tr"></span><span className="tick bl"></span><span className="tick br"></span>
            <div className={styles.figureStage}>
              <Image
                src="/NewProfile.png"
                alt="Kulindu Pabasara"
                width={420}
                height={520}
                className={styles.heroImage}
                priority
              />
              <span className={styles.badgeAvailable}>● Available for hire</span>
              <span className={styles.badgeExp}>2+ yrs exp.</span>
            </div>
            <div className="viewport-caption">
              <span>Fig. 01 — K. Pabasara</span>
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
              My stack spans the full lifecycle — from database design and REST APIs to modern, reactive frontends.
            </p>
          </div>
          <div className={styles.skillsGrid}>
            {skills.map((skill, i) => (
              <div key={i} className={styles.skillItem}>
                <div className={styles.skillMeta}>
                  <span className={styles.skillIcon}>{skill.icon}</span>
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
                <svg className={styles.expertiseGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{item.glyph}</svg>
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
