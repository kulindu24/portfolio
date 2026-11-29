import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { LaptopMockup, TabletMockup, MonitorMockup } from './DeviceMockups'
import TiltCard from './TiltCard'

const PROJECTS = [
  {
    Mockup: LaptopMockup,
    gradient: 'from-cyan-500/20 to-blue-600/20',
    accent: '#22d3ee',
    title: 'Leonara',
    desc: 'A fully customized e-commerce platform with role-based access, product management and order handling.',
    tags: ['ASP.NET Core', 'SQL Server', 'JavaScript'],
    live: 'https://leonara-e6bqdtb5g6g5bwdq.canadacentral-01.azurewebsites.net/',
    github: 'https://github.com/kulindupr/E-Commerce-Leonara',
  },
  {
    Mockup: TabletMockup,
    gradient: 'from-fuchsia-500/20 to-purple-600/20',
    accent: '#c084fc',
    title: 'Milan POS',
    desc: 'A full-featured Point of Sale system for retail operations with billing, inventory and RBAC.',
    tags: ['React.js', 'Node.js', 'MongoDB'],
    live: 'https://milan-pos-client.vercel.app/login',
    github: 'https://github.com/kulindupr/Milan-Pos',
  },
  {
    Mockup: MonitorMockup,
    gradient: 'from-emerald-500/20 to-teal-600/20',
    accent: '#2dd4bf',
    title: 'InternLink AI Assistant',
    desc: 'An AI-powered RAG chatbot guiding students with career development and job-search support.',
    tags: ['LangChain', 'OpenAI', 'React.js'],
    github: 'https://github.com/kulindupr/Ai-Assistant-Rag',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
            <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)]" />
            Featured Projects
          </div>
          <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
            Some of My Notable Work
          </h2>
        </div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--accent-blue)]"
        >
          View All Projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROJECTS.map(({ Mockup, gradient, accent, title, desc, tags, live, github }) => (
          <TiltCard
            key={title}
            className="flex items-stretch gap-2.5 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2.5"
          >
            <div className={`w-2/5 flex-shrink-0 rounded-lg bg-gradient-to-br ${gradient}`}>
              <Mockup accent={accent} />
            </div>

            <div className="flex flex-1 flex-col justify-center">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{desc}</p>

              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-[var(--bg-card-hover)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex items-center gap-2">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-button inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
                  >
                    <SiGithub className="h-3 w-3" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
