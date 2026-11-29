import { useRef } from 'react'
import { ArrowRight, Download, Database } from 'lucide-react'
import {
  SiSharp,
  SiDotnet,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
} from 'react-icons/si'
import { motion, useScroll, useTransform } from 'framer-motion'
import heroBg from '../assets/hero-bg.webp'

const TECH_STACK = [
  { icon: SiSharp, color: '#512BD4' },
  { icon: SiDotnet, color: '#512BD4' },
  { icon: Database, color: '#CC2927' },
  { icon: SiReact, color: '#61DAFB' },
  { icon: SiNextdotjs, color: '#FFFFFF' },
  { icon: SiJavascript, color: '#F7DF1E' },
  { icon: SiMongodb, color: '#47A248' },
  { icon: SiNodedotjs, color: '#5FA04E' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[var(--bg-primary)]"
    >
      <motion.img
        src={heroBg}
        alt=""
        style={{ y: bgY }}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 pb-20 pt-24">
        <div className="max-w-xl">
          <span className="mt-16 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/60 px-4 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for new opportunities
          </span>

          <h1 className="mt-2 text-5xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-6xl">
            Hi, I'm
            <br />
            <span className="neon-text">Kulindu Pabasara</span>
          </h1>

          <p className="mt-3 text-xl font-semibold text-[var(--text-secondary)]">
            Full-Stack Software Engineer
          </p>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-muted)]">
            I build modern, scalable and user-friendly web applications with a
            passion for clean code, innovative solutions and exceptional user
            experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="neon-button inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/Kulindu_Pabasara_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {TECH_STACK.map(({ icon: Icon, color }, i) => (
              <span
                key={i}
                className="tech-icon flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/80"
                style={{ '--glow-color': `${color}99`, animationDelay: `${i * 0.15}s` }}
              >
                <Icon className="h-5 w-5" style={{ color }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
