import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Briefcase,
  Trophy,
  Building2,
  Award,
  ShoppingCart,
  HeartPulse,
  Store,
  Bot,
  ShieldCheck,
  Smartphone,
  FileText,
  Monitor,
  Cpu,
  Server,
  Sparkles,
  Download,
  ArrowRight,
} from 'lucide-react'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'
import kulinduPhoto from '../assets/kulindu-photo.webp'

const STATS = [
  { icon: Briefcase, value: '2', label: 'Years Experience' },
  { icon: Trophy, value: '10+', label: 'Projects Delivered' },
  { icon: Building2, value: '2', label: 'Companies Worked' },
  { icon: Award, value: '10+', label: 'Certifications' },
]

const SKILLS = [
  { label: 'C# / .NET Core', value: 90 },
  { label: 'ASP.NET MVC', value: 88 },
  { label: 'React.js', value: 85 },
  { label: 'Next.js', value: 82 },
  { label: 'JavaScript', value: 88 },
  { label: 'TypeScript', value: 75 },
  { label: 'SQL Server', value: 85 },
  { label: 'MongoDB', value: 78 },
  { label: 'Node.js', value: 80 },
  { label: 'Python', value: 65 },
  { label: 'HTML5 / CSS3', value: 92 },
  { label: 'Git / GitHub', value: 88 },
  { label: 'IoT / Arduino', value: 60 },
  { label: 'SQL / SSMS (Stored Procedures)', value: 85 },
]

const DOMAINS = [
  { icon: Building2, title: 'ERP Systems', desc: 'Healthcare, education and enterprise ERP module development with business workflow automation.' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Full-featured e-commerce platforms with product management, order handling and RBAC.' },
  { icon: HeartPulse, title: 'EMR Systems', desc: 'Electronic Medical Records systems to digitize patient data and streamline clinical workflows.' },
  { icon: Store, title: 'POS Systems', desc: 'Point of Sale systems for retail operations with real-time business management.' },
  { icon: Bot, title: 'AI Integration', desc: 'RAG chatbot development and AI-powered features for modern web applications.' },
  { icon: ShieldCheck, title: 'RBAC & Security', desc: 'Role-Based Access Control implementation and secure REST API development with JWT.' },
  { icon: Smartphone, title: 'Mobile App Development', desc: 'Cross-platform mobile applications with clean UI and integration into backend business systems.' },
  { icon: FileText, title: 'CMS', desc: 'Content Management Systems for publishing, editorial workflows, and structured content delivery.' },
  { icon: Monitor, title: 'Windows Applications', desc: 'Desktop applications for Windows built with C# and .NET for internal business tooling.' },
  { icon: Cpu, title: 'IoT & Embedded Systems', desc: 'Arduino-based embedded systems and IoT device integration for hardware-connected applications.' },
  { icon: Server, title: 'Windows Server', desc: 'Windows Server administration and IIS deployment and configuration for hosting enterprise web applications.' },
  { icon: Sparkles, title: 'AI Agents', desc: 'Working with AI coding agents like Claude to boost development efficiency, accuracy, and delivery speed.' },
]

const INTERESTS = [
  'Open Source',
  'AI & ML',
  'Gaming',
  'Reading',
  'Running',
  'Travelling',
  'Riding',
  'Movie Watching',
  'Content Creating',
]

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
      <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_2px_var(--neon-glow)]" />
      {children}
    </div>
  )
}

export default function About() {
  return (
    <main className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute -top-20 left-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent-blue)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] top-[280px] h-[380px] w-[380px] rounded-full bg-[var(--accent-violet)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-[20%] h-[320px] w-[320px] rounded-full bg-[var(--accent-cyan)]/10 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <Reveal>
            <SectionLabel>About Me</SectionLabel>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl">
              Hi, I'm <span className="neon-text">Kulindu Pabasara</span>
            </h1>
            <p className="mt-2 text-lg font-semibold text-[var(--text-secondary)]">
              Software Engineer &amp; Full-Stack Developer
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">
              Software Engineer with 2 years of industry experience building scalable web
              applications and enterprise software solutions. Passionate about solving real-world
              business challenges through clean, efficient code and modern technologies while
              continuously growing as a developer.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="/Kulindu_Pabasara_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
              >
                Let's Talk
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="justify-self-center">
            <div className="neon-card w-fit overflow-hidden p-2">
              <img
                src={kulinduPhoto}
                alt="Kulindu Pabasara"
                loading="eager"
                decoding="async"
                width="220"
                height="275"
                className="h-[275px] w-[220px] rounded-lg object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <TiltCard className="neon-card flex flex-col items-center gap-1.5 p-4 text-center">
                <Icon className="h-6 w-6 text-[var(--accent-blue)]" />
                <p className="text-2xl font-bold text-[var(--text-primary)]">{value}</p>
                <p className="text-xs text-[var(--text-muted)]">{label}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-12">
        <Reveal>
          <SectionLabel>Expertise</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Technical Skills</h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            My stack spans the full lifecycle from database design and REST APIs to modern,
            reactive frontends.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="neon-card mt-5 grid grid-cols-1 gap-x-8 gap-y-4 p-5 sm:grid-cols-2">
            {SKILLS.map(({ label, value }, i) => (
              <div key={label}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--text-secondary)]">{label}</span>
                  <span className="font-semibold text-[var(--accent-cyan)]">{value}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-hover)]">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: 'var(--gradient-primary)',
                      boxShadow: '0 0 8px 1px var(--neon-glow)',
                    }}
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${value}%` }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 1, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-12">
        <Reveal>
          <SectionLabel>Domain</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Areas of Expertise</h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            Deep domain knowledge in enterprise systems and product development.
          </p>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <TiltCard max={5} className="neon-card flex flex-col gap-2 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{desc}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <SectionLabel>Personal</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Beyond The Code</h2>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {INTERESTS.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -2 }}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-blue)] hover:text-[var(--accent-cyan)] hover:shadow-[0_0_12px_1px_var(--neon-glow)]"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="neon-card mt-8 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Ready to build something great?
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                I'm always open to exciting projects and new opportunities.
              </p>
            </div>
            <Link
              to="/contact"
              className="neon-button inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              Get In Touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
