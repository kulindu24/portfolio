import { ArrowRight } from 'lucide-react'
import {
  Code2,
  Server,
  Database,
  LayoutTemplate,
  Building2,
  Bot,
  Search,
  ClipboardList,
  Hammer,
  FlaskConical,
  Rocket,
  LifeBuoy,
} from 'lucide-react'
import {
  SiSharp,
  SiDotnet,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiGit,
} from 'react-icons/si'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'

const SERVICES = [
  {
    icon: Code2,
    title: 'Full-Stack Web Development',
    tagline: 'End-to-end web applications from database to UI.',
    bullets: [
      'ASP.NET Core / .NET Web API backends',
      'React.js & Next.js frontends',
      'SQL Server & MongoDB databases',
      'REST API design & integration',
      'Authentication & authorization (JWT, RBAC)',
    ],
  },
  {
    icon: Server,
    title: 'Backend & API Engineering',
    tagline: 'Robust, scalable server-side systems and APIs.',
    bullets: [
      'RESTful API development',
      'Entity Framework Core & stored procedures',
      'Business logic & workflow implementation',
      'Performance optimization & caching',
      'Microservices architecture',
    ],
  },
  {
    icon: Database,
    title: 'Database Design & Optimization',
    tagline: 'Efficient schemas, queries and data management.',
    bullets: [
      'SQL Server & MySQL schema design',
      'MongoDB document modeling',
      'Query optimization & indexing',
      'Stored procedures & triggers',
      'Data migration & transformation',
    ],
  },
  {
    icon: LayoutTemplate,
    title: 'Frontend & UI Development',
    tagline: 'Modern, responsive and accessible interfaces.',
    bullets: [
      'React.js component development',
      'Next.js App Router & SSR',
      'Responsive & mobile-first design',
      'CSS Modules, Bootstrap & Tailwind',
      'Performance optimization & SEO',
    ],
  },
  {
    icon: Building2,
    title: 'Enterprise System Development',
    tagline: 'ERP, POS, EMR and business-grade solutions.',
    bullets: [
      'ERP module development',
      'POS & billing systems',
      'EMR & healthcare software',
      'RBAC & permission management',
      'Business workflow automation',
    ],
  },
  {
    icon: Bot,
    title: 'AI Feature Integration',
    tagline: 'AI-powered features and intelligent systems.',
    bullets: [
      'RAG chatbot development',
      'OpenAI / LLM API integration',
      'Vector database setup',
      'AI-powered search & recommendations',
      'MERN + AI stack development',
    ],
  },
]

const PROCESS = [
  { num: '01', title: 'Discovery', Icon: Search, desc: 'Understanding goals, users and technical constraints.' },
  { num: '02', title: 'Planning', Icon: ClipboardList, desc: 'Architecture, data model and timeline laid out.' },
  { num: '03', title: 'Development', Icon: Hammer, desc: 'Iterative builds with regular check-ins.' },
  { num: '04', title: 'Testing', Icon: FlaskConical, desc: 'Unit, integration and UAT before release.' },
  { num: '05', title: 'Deployment', Icon: Rocket, desc: 'CI/CD pipelines, monitoring and documentation.' },
  { num: '06', title: 'Support', Icon: LifeBuoy, desc: 'Ongoing maintenance and feature iteration.' },
]

const TECH_STACK = [
  { icon: SiSharp, label: 'C# / .NET' },
  { icon: SiDotnet, label: 'ASP.NET Core' },
  { icon: SiReact, label: 'React.js' },
  { icon: SiNextdotjs, label: 'Next.js' },
  { icon: SiNodedotjs, label: 'Node.js' },
  { icon: SiJavascript, label: 'JavaScript' },
  { icon: SiTypescript, label: 'TypeScript' },
  { icon: Database, label: 'SQL Server' },
  { icon: SiMongodb, label: 'MongoDB' },
  { icon: SiGit, label: 'Git & Azure' },
]

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
      <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_2px_var(--neon-glow)]" />
      {children}
    </div>
  )
}

export default function Services() {
  return (
    <main className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute -top-20 right-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent-violet)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-[-10%] top-[360px] h-[380px] w-[380px] rounded-full bg-[var(--accent-blue)]/20 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-10">
        <Reveal>
          <SectionLabel>What I Do</SectionLabel>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl">
            <span className="neon-text">Services</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            End-to-end software engineering services, from ideation to deployment.
          </p>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, tagline, bullets }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <TiltCard max={5} className="neon-card flex h-full flex-col gap-3 p-5">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{title}</h3>
                <p className="-mt-2 text-xs text-[var(--text-muted)]">{tagline}</p>
                <ul className="flex flex-col gap-1.5">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent-blue)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <Reveal>
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">Development Process</h2>
        </Reveal>

        <div className="relative mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          <div className="pointer-events-none absolute inset-x-0 top-5 hidden h-px bg-[var(--border-color)] lg:block" />
          {PROCESS.map(({ num, title, Icon, desc }, i) => (
            <Reveal key={num} delay={i * 0.06}>
              <div className="relative flex flex-col items-start gap-2">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent-blue)] bg-[var(--bg-primary)] text-xs font-bold text-[var(--accent-blue)]">
                  {num}
                </span>
                <Icon className="h-4 w-4 text-[var(--accent-cyan)]" />
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-14">
        <Reveal>
          <SectionLabel>Stack</SectionLabel>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
            Technologies I Work With Daily
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {TECH_STACK.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-3 py-3 text-center"
              >
                <Icon className="h-5 w-5 text-[var(--accent-cyan)]" />
                <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <div className="neon-card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Let's build something together</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Tell me about your project and I'll get back to you.
              </p>
            </div>
            <a
              href="/contact"
              className="neon-button inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
