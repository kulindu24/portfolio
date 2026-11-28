import logo from '../assets/logo.webp'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { Mail } from 'lucide-react'

const SOCIALS = [
  { icon: FaLinkedin, href: 'https://linkedin.com/in/kulindupabasara', label: 'LinkedIn' },
  { icon: SiGithub, href: 'https://github.com/kulindupr', label: 'GitHub' },
  { icon: FaWhatsapp, href: 'https://wa.me/94717717554', label: 'WhatsApp' },
  { icon: Mail, href: 'mailto:kulindupabasara16@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative">
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--accent-blue) 50%, transparent)',
          boxShadow: '0 0 8px 1px var(--neon-glow)',
        }}
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm sm:flex-row">
        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
          <img src={logo} alt="" className="h-7 w-7" style={{ mixBlendMode: 'screen' }} />
          <span className="font-semibold text-[var(--text-primary)]">Kulindu Pabasara</span>
          <span className="text-[var(--border-color)]">&bull;</span>
          <span className="text-[var(--text-muted)]">Full-Stack Software Engineer</span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] transition hover:border-[var(--accent-blue)] hover:text-[var(--accent-cyan)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} Kulindu Pabasara. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
