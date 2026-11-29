import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'kulindupabasara16@gmail.com', href: 'mailto:kulindupabasara16@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+94 717 717 554', href: 'tel:+94717717554' },
  { icon: MapPin, label: 'Current Location', value: 'Malabe, Colombo, Sri Lanka' },
  { icon: MapPin, label: 'Residential', value: 'Matara, Sri Lanka' },
]

const SOCIALS = [
  { icon: FaLinkedin, href: 'https://linkedin.com/in/kulindupabasara', label: 'LinkedIn' },
  { icon: SiGithub, href: 'https://github.com/kulindupr', label: 'GitHub' },
  { icon: FaWhatsapp, href: 'https://wa.me/94717717554', label: 'WhatsApp' },
]

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
      <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_2px_var(--neon-glow)]" />
      {children}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`
    const mailto = `mailto:kulindupabasara16@gmail.com?subject=${encodeURIComponent(
      form.subject || 'Portfolio enquiry'
    )}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <main className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute -top-20 right-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent-blue)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-[-10%] top-[320px] h-[380px] w-[380px] rounded-full bg-[var(--accent-violet)]/20 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-10">
        <Reveal>
          <SectionLabel>Get In Touch</SectionLabel>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl">
            Let's Work <span className="neon-text">Together</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            My inbox is always open. I'll get back to you as soon as possible.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/60 px-4 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for opportunities &bull; Freelance &amp; Full-time roles
          </div>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }, i) => (
              <Reveal key={label} delay={i * 0.06}>
                {href ? (
                  <a
                    href={href}
                    className="neon-card flex items-center gap-3 p-4 transition hover:border-[var(--accent-blue)]"
                  >
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">{label}</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="neon-card flex items-center gap-3 p-4">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-blue)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">{label}</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{value}</p>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="neon-card flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-violet)] text-white shadow-[0_0_12px_1px_var(--neon-glow)]">
                  <Clock className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Hours</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Mon–Fri, 9am–6pm IST
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex items-center gap-3 pt-1">
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white text-[var(--bg-primary)] transition hover:shadow-[0_0_12px_2px_var(--neon-glow)]"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-3">
            <TiltCard max={2} className="neon-card p-6">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Send a Message</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                I'll reply within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-[var(--text-secondary)]">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-blue)]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-[var(--text-secondary)]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-blue)]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-blue)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="resize-none rounded-lg border border-[var(--border-color)] bg-[var(--bg-card-hover)]/50 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-blue)]"
                  />
                </div>

                <button
                  type="submit"
                  className="neon-button mt-2 inline-flex items-center justify-center gap-2 self-start px-6 py-3 text-sm font-semibold"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </TiltCard>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
