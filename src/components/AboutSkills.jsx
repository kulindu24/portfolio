import { Link } from 'react-router-dom'
import { Briefcase, GraduationCap, Trophy, ArrowRight, Database } from 'lucide-react'
import {
  SiSharp,
  SiDotnet,
  SiMongodb,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiPython,
  SiGit,
  SiGithub,
  SiHtml5,
  SiArduino,
} from 'react-icons/si'
import TiltCard from './TiltCard'

const STATS = [
  { icon: Briefcase, title: '5+', subtitle: 'Projects Completed', color: '#38BDF8' },
  { icon: GraduationCap, title: 'BSc (Hons)', subtitle: 'in Information Technology', color: '#A78BFA' },
  { icon: Trophy, title: 'Always Learning', subtitle: null, color: '#FBBF24' },
]

const SKILLS = [
  { icon: SiSharp, label: 'C#', color: '#512BD4' },
  { icon: SiDotnet, label: '.NET', color: '#512BD4' },
  { icon: SiDotnet, label: 'ASP.NET', color: '#512BD4' },
  { icon: Database, label: 'SQL Server', color: '#CC2927' },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, label: 'Next.js', color: '#FFFFFF' },
  { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#5FA04E' },
  { icon: SiTailwindcss, label: 'Tailwind CSS', color: '#38BDF8' },
  { icon: SiPython, label: 'Python', color: '#3776AB' },
  { icon: SiHtml5, label: 'HTML5', color: '#E34F26' },
  { icon: SiGit, label: 'Git', color: '#F05032' },
  { icon: SiGithub, label: 'GitHub', color: '#FFFFFF' },
  { icon: SiArduino, label: 'Arduino', color: '#00979D' },
]

export default function AboutSkills() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TiltCard max={5} className="neon-card flex flex-col gap-3 p-4 sm:flex-row">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
              <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)]" />
              About Me
            </div>
            <h2 className="mt-1.5 text-lg font-bold leading-snug text-[var(--text-primary)]">
              Turning Ideas
              <br />
              Into Powerful Solutions
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              I'm a passionate Full-Stack Software Engineer with a strong
              foundation in modern web technologies. I love building scalable
              applications, solving complex problems, and continuously
              learning new technologies.
            </p>
            <Link
              to="/about"
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-5 py-1.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-4 border-t border-[var(--border-color)] pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            {STATS.map(({ icon: Icon, title, subtitle, color }) => (
              <div key={title} className="flex items-center gap-3">
                <Icon className="h-7 w-7 flex-shrink-0" style={{ color }} />
                <div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">{title}</p>
                  {subtitle && <p className="text-base text-[var(--text-muted)]">{subtitle}</p>}
                </div>
              </div>
            ))}
          </div>
        </TiltCard>

        <TiltCard max={5} className="neon-card p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
            <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)]" />
            My Skills
          </div>
          <h2 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            Technologies I Work With
          </h2>

          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {SKILLS.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-2 py-2 text-center"
              >
                <Icon className="h-5 w-5" style={{ color }} />
                <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
              </div>
            ))}
          </div>
        </TiltCard>
      </div>
    </section>
  )
}
