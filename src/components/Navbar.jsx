import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Download } from 'lucide-react'
import logo from '../assets/logo.webp'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
]

const CV_URL = '/Kulindu_Pabasara_CV.pdf'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-color)] bg-[var(--bg-primary)]/70 backdrop-blur-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
          <img src={logo} alt="" className="h-8 w-8" style={{ mixBlendMode: 'screen' }} />
          Kulindu Pabasara
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 text-sm font-medium text-[var(--text-secondary)] lg:flex lg:gap-8">
          {links.map(({ label, href }) => {
            const isActive = pathname === href
            return (
              <li key={label}>
                <Link
                  to={href}
                  className={
                    isActive
                      ? 'relative pb-1 text-[var(--text-primary)] after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[var(--accent-blue)] after:shadow-[0_0_8px_2px_var(--neon-glow)]'
                      : 'pb-1 transition hover:text-[var(--accent-cyan)]'
                  }
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>

        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full border border-[var(--accent-royal)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] shadow-[0_0_12px_1px_var(--neon-glow)] transition hover:bg-[var(--accent-royal)]/10 lg:inline-flex"
        >
          Download CV
          <Download className="h-4 w-4" />
        </a>

        <button
          className="text-[var(--text-primary)] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-6 pb-4 lg:hidden">
          <ul className="flex flex-col gap-3 pt-3 text-sm font-medium text-[var(--text-secondary)]">
            {links.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent-royal)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] shadow-[0_0_12px_1px_var(--neon-glow)] transition hover:bg-[var(--accent-royal)]/10"
          >
            Download CV
            <Download className="h-4 w-4" />
          </a>
        </div>
      )}

      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--accent-blue) 50%, transparent)',
          boxShadow: '0 0 8px 1px var(--neon-glow)',
        }}
      />
    </header>
  )
}
