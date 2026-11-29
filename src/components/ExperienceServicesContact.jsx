import { Link } from 'react-router-dom'
import { Briefcase, Star, Send, Check, Mail, ArrowRight } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import servicesImg from '../assets/services-illustration.webp'
import TiltCard from './TiltCard'

const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'X365',
    period: 'Jan 2026 – Present',
    desc: 'Building e-commerce & ERP solutions.',
  },
  {
    role: 'Associate Software Engineer',
    company: 'Xenosys Software Solution',
    period: 'May – Dec 2025',
    desc: 'Enhanced web & e-commerce platforms.',
  },
]

const SERVICES = [
  'Full-Stack Web Development',
  'Backend & API Engineering',
  'Database Design & Optimization',
]

const SOCIALS = [
  { icon: SiGithub, href: 'https://github.com/kulindupr' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/kulindupabasara' },
  { icon: FaWhatsapp, href: 'https://wa.me/94717717554' },
  { icon: Mail, href: 'mailto:kulindupabasara16@gmail.com' },
]

function CardHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div>
        <h3 className="text-base font-bold leading-tight text-[var(--text-primary)]">{title}</h3>
        {subtitle && <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>}
      </div>
    </div>
  )
}

export default function ExperienceServicesContact() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <TiltCard max={5} className="neon-card flex flex-col p-3">
          <CardHeader icon={Briefcase} title="My Experience" />
          <div className="mt-2.5 flex flex-col gap-2.5">
            {EXPERIENCE.map((item, i) => (
              <div key={item.role} className="relative flex gap-3 pl-1">
                <div className="flex flex-col items-center">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--accent-blue)] shadow-[0_0_6px_2px_var(--neon-glow)]" />
                  {i < EXPERIENCE.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-[var(--border-color)]" />
                  )}
                </div>
                <div className="pb-0.5">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">{item.role}</h4>
                  <p className="text-xs font-medium text-[var(--accent-cyan)]">
                    {item.company} &bull; {item.period}
                  </p>
                  <p className="text-xs leading-snug text-[var(--text-muted)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/experience"
            className="mt-auto flex items-center justify-end gap-1.5 pt-2.5 text-xs font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--accent-blue)]"
          >
            View All Experience
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </TiltCard>

        <TiltCard max={5} className="neon-card flex flex-col p-3">
          <CardHeader icon={Star} title="My Services" subtitle="What I Offer" />
          <div className="mt-2.5 flex items-center gap-3">
            <ul className="flex flex-1 flex-col gap-1.5">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="flex h-4.5 w-4.5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--accent-blue)]">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <img
              src={servicesImg}
              alt=""
              className="h-28 w-28 flex-shrink-0 object-contain"
            />
          </div>
          <Link
            to="/services"
            className="mt-auto flex items-center justify-end gap-1.5 pt-2.5 text-xs font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--accent-blue)]"
          >
            View All Services
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </TiltCard>

        <TiltCard max={5} className="neon-card flex flex-col p-3">
          <CardHeader icon={Send} title="Get In Touch" subtitle="Let's work together!" />
          <p className="mt-2 text-sm leading-snug text-[var(--text-muted)]">
            Have a project in mind or just want to say hello? Feel free to reach out.
          </p>
          <div className="mt-auto flex items-center justify-end gap-3 pt-2.5">
            {SOCIALS.map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white text-[var(--bg-primary)] transition hover:shadow-[0_0_12px_2px_var(--neon-glow)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <Link
              to="/contact"
              className="neon-button inline-flex items-center gap-2 px-5 py-1.5 text-sm font-semibold"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}
