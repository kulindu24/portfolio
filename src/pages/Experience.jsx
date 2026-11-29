import { ArrowRight, Download, GraduationCap, Languages, Award } from 'lucide-react'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'

const CV_URL = '/Kulindu_Pabasara_CV.pdf'

const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'X365',
    type: 'Full-time',
    period: 'January 2026 – Present',
    current: true,
    bullets: [
      'Developing and maintaining e-commerce platforms and ERP solutions',
      'Contributing to healthcare and education ERP modules — business logic, workflows, database solutions',
      'Full-stack work including system design, backend, API integration, debugging and continuous improvements',
    ],
    tags: ['C#', 'ASP.NET Core', '.NET Web API', 'SQL Server', 'Windows Server'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Xenosys Software Solution',
    type: 'Full-time',
    period: 'May 2025 – December 2025 · 8 months',
    bullets: [
      'Developed and enhanced web apps, resolving software issues',
      'Contributed to Windows application and e-commerce platform development',
      'Collaborated on requirements, design, testing and delivery',
    ],
    tags: ['C#', '.NET Core', 'ASP.NET MVC', 'SQL Server', 'JavaScript'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Xenosys Software Solution',
    type: 'Internship',
    period: 'November 2024 – May 2025 · 6 months',
    bullets: [
      'Began professional development, learning C#, .NET, ASP.NET Core and SQL',
      'Developed web app features across frontend, backend and database',
      'Gained experience with debugging, version control, requirements and teamwork',
    ],
    tags: ['C#', 'ASP.NET Core', 'SQL Server', 'Git', 'Visual Studio'],
  },
]

const CERTIFICATIONS = [
  { title: 'C# Mastering Course for Intermediate Level', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-b97e9c4b-0510-4766-9aae-fde2a2991b43/' },
  { title: 'C# Mastering Course for Professional Level', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-f5b3deb5-0c35-41b4-8f5a-0b5e3fc7ad5a/' },
  { title: 'JavaScript OOP: Mastering Modern Object-Oriented Programming', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-44dc24c8-0e3a-4e94-9fda-288195abf947/' },
  { title: 'Next.js Web Development: Master this Powerful React Framework', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-c7711900-84b0-4739-b716-0697a51b9185/' },
  { title: 'Complete JavaScript with HTML5 & CSS3: From Zero to Expert (2024)', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-ab077dda-3cd1-404e-99d2-068b1e3aa89f/' },
  { title: 'Next-Gen Web Development: JavaScript & AI Essentials', issuer: 'Udemy', href: 'https://www.udemy.com/certificate/UC-08b34d85-1fc5-4771-9f7e-f4ebc224bd22/' },
  { title: 'Introduction to Amazon Simple Storage Service (S3)', issuer: 'AWS Training & Certification', href: '/certs/AWS-S3-Intro.pdf' },
  { title: 'AWS SimuLearn: Networking Concepts', issuer: 'AWS Training & Certification', href: '/certs/AWS-Networking-Concepts.pdf' },
  { title: 'AWS SimuLearn: Connecting VPCs', issuer: 'AWS Training & Certification', href: '/certs/AWS-Connecting-VPCs.pdf' },
  { title: 'AWS SimuLearn: File Systems in the Cloud', issuer: 'AWS Training & Certification', href: '/certs/AWS-File-Systems-Cloud.pdf' },
  { title: 'AWS SimuLearn: Highly Available Web Applications', issuer: 'AWS Training & Certification', href: '/certs/AWS-Highly-Available-Web-Apps.pdf' },
  { title: 'AWS SimuLearn: Auto-Healing and Scaling Applications', issuer: 'AWS Training & Certification', href: '/certs/AWS-Auto-Healing-Scaling.pdf' },
  { title: 'AWS SimuLearn: Core Security Concepts', issuer: 'AWS Training & Certification', href: '/certs/AWS-Core-Security-Concepts.pdf' },
  { title: 'AWS SimuLearn: Databases in Practice', issuer: 'AWS Training & Certification', href: '/certs/AWS-Databases-in-Practice.pdf' },
]

const LANGUAGES = [
  { label: 'English', level: 'Professional Working Proficiency' },
  { label: 'Sinhala', level: 'Native / Mother Tongue' },
]

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
      <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_2px_var(--neon-glow)]" />
      {children}
    </div>
  )
}

export default function Experience() {
  return (
    <main className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute -top-20 left-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent-blue)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] top-[300px] h-[380px] w-[380px] rounded-full bg-[var(--accent-violet)]/20 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-10">
        <Reveal>
          <SectionLabel>Background</SectionLabel>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl">
            Experience &amp; <span className="neon-text">Education</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            2 years of hands-on industry experience combined with a strong academic
            background in Information Technology.
          </p>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <Reveal>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Work Experience</h2>
        </Reveal>

        <div className="relative mt-6 flex flex-col gap-5">
          {EXPERIENCE.map((item, i) => (
            <Reveal key={item.role + item.period} delay={i * 0.08}>
              <TiltCard max={3} className="neon-card flex flex-col gap-2.5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.role}</h3>
                    <p className="text-sm font-medium text-[var(--accent-cyan)]">
                      {item.company} &bull; {item.type}
                    </p>
                  </div>
                  <span className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                    {item.period}
                    {item.current && (
                      <span className="rounded-full bg-[var(--accent-blue)]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[var(--accent-blue)]">
                        Current
                      </span>
                    )}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent-blue)]" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--bg-card-hover)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <Reveal>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Education</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <TiltCard max={3} className="neon-card mt-5 flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:gap-4">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-violet)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Bachelor of Science (Honours) in Information Technology
              </h3>
              <p className="text-sm font-medium text-[var(--accent-cyan)]">
                Sri Lanka Institute of Information Technology (SLIIT)
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                2022 – September 2026 &bull; Expected Graduation: September 2026
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Software engineering, data structures, algorithms and system design
                foundations.
              </p>
            </div>
          </TiltCard>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <Reveal>
          <SectionLabel>Credentials</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Certifications</h2>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.06}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-card flex items-center gap-3 p-4 transition hover:border-[var(--accent-blue)]"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white">
                  <Award className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">{c.title}</p>
                  {c.issuer && <p className="text-xs text-[var(--text-muted)]">{c.issuer}</p>}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionLabel>Communication</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Languages</h2>
        </Reveal>
        <div className="mt-5 flex flex-wrap gap-3">
          {LANGUAGES.map((l) => (
            <div key={l.label} className="neon-card flex items-center gap-2.5 px-4 py-3">
              <Languages className="h-4 w-4 text-[var(--accent-cyan)]" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">{l.label}</span>
              <span className="text-xs text-[var(--text-muted)]">&bull; {l.level}</span>
            </div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="neon-card mt-10 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Ready to hire?</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Get the full picture or reach out directly.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap items-center gap-3">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
              >
                <Download className="h-4 w-4" />
                Download Full CV
              </a>
              <a
                href="/contact"
                className="neon-button inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
