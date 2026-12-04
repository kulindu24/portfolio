import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import TiltCard from '../components/TiltCard'
import Reveal from '../components/Reveal'

const PROJECTS = [
  {
    code: 'DWG-17',
    title: 'Aelin Solo Teacher LMS',
    tag: 'Full Stack · Product (In Development)',
    period: '2026 – Present',
    desc: 'A lightweight LMS SaaS for independent teachers and tutors, built for Aelin Technologies — one teacher per workspace, courses, quizzes, assignments and certificates.',
    bullets: [
      'Course builder: sections, lessons, video/text/PDF resources',
      'Quizzes and assignments with server-side grading',
      'Student learning portal with progress tracking and certificates',
      'Platform admin layer for teacher accounts, plans and support',
    ],
    tags: ['React', 'TypeScript', 'NestJS', 'Supabase', 'Tailwind CSS'],
    live: 'https://aelin-solo-teacher-lms-kulinduprs-projects.vercel.app',
  },
  {
    code: 'DWG-16',
    title: 'Aelin Order Manager',
    tag: 'Full Stack · Product (In Development)',
    period: '2026 – Present',
    desc: 'A multi-tenant order & sales management SaaS for small businesses, built for Aelin Technologies — orders, products, customers, inventory and reporting for Sri Lankan retail and social-media sellers.',
    bullets: [
      'Order lifecycle: creation, payments, fulfillment and delivery',
      'Product catalog with variants and stock tracking',
      'Customer and inventory management with movement history',
      'Tenant-level RBAC (owner/staff roles) and platform admin tools',
    ],
    tags: ['React', 'TypeScript', 'NestJS', 'Supabase', 'Tailwind CSS'],
    live: 'https://aelin-order-manager-kulinduprs-projects.vercel.app',
  },
  {
    code: 'DWG-15',
    title: 'Aelin LMS',
    tag: 'Full Stack · Product (In Development)',
    period: '2026 – Present',
    desc: 'A configurable, multi-tenant Learning Management System SaaS for schools, academies and corporate training, built for Aelin Technologies.',
    bullets: [
      'Courses, sections, lessons and learner enrollment',
      'Assessments, assignments and grading',
      'Certificates with public verification',
      'Tenant-level RBAC (owner/admin/instructor/learner)',
    ],
    tags: ['React', 'TypeScript', 'NestJS', 'Supabase', 'Tailwind CSS'],
    live: 'https://aelin-lms-kulinduprs-projects.vercel.app',
  },
  {
    code: 'DWG-00',
    title: 'Aelin Gym Manager',
    tag: 'Full Stack · Product (In Development)',
    period: '2026 – Present',
    desc: 'A multi-tenant gym management platform being built for Aelin Technologies — offline-first PWA for members, memberships, attendance, payments and staff, with Supabase RLS-backed multi-tenancy.',
    bullets: [
      'Member, membership and attendance management',
      'Payment recording with immutable, auditable records',
      'Role-based staff access (owner/manager/receptionist/trainer)',
      'Offline-first sync design (PowerSync + Supabase, in progress)',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PowerSync'],
    live: 'https://aelin-gym-manager.vercel.app',
  },
  {
    code: 'DWG-01',
    title: 'Leonara — E-Commerce Platform',
    tag: 'Full Stack · Client Project (Freelance)',
    period: 'Jan 2026 – Present',
    desc: 'A customized e-commerce platform for online selling, with role-based access, product management, customer interactions, order handling and sales functions.',
    bullets: [
      'RBAC authentication and authorization',
      'Product management, order handling, sales reporting',
      'Customized seller/admin dashboard',
      'REST API integration',
    ],
    tags: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework', 'JavaScript', 'Bootstrap'],
    live: 'https://leonara-e6bqdtb5g6g5bwdq.canadacentral-01.azurewebsites.net/',
    github: 'https://github.com/kulindupr/E-Commerce-Leonara',
  },
  {
    code: 'DWG-02',
    title: 'Milan — POS System for Food City',
    tag: 'Full Stack · Client Project (Freelance)',
    period: 'May 2026 – Present',
    desc: 'A full POS system for retail and food-city operations, with role-based access and real-time management covering sales, billing, inventory and reporting.',
    bullets: [
      'Sales processing and billing engine',
      'Inventory and supplier management',
      'RBAC for Admin, Cashier and Manager roles',
      'Real-time reporting dashboard',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Authentication', 'REST APIs'],
    live: 'https://milan-pos-client.vercel.app/login',
    github: 'https://github.com/kulindupr/Milan-Pos',
  },
  {
    code: 'DWG-03',
    title: 'InternLink AI Assistant',
    tag: 'AI · Full Stack · Academic Project',
    period: '2025',
    desc: 'A RAG chatbot for an internship management system that gives career guidance to undergraduate and graduate students.',
    bullets: [
      'RAG architecture',
      'Career guidance and CV advice engine',
      'Job search and skill improvement support',
      'Integrated into a full-stack web platform',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Python', 'LangChain', 'OpenAI'],
    github: 'https://github.com/kulindupr/Ai-Assistant-Rag',
  },
  {
    code: 'DWG-04',
    title: 'EMR System',
    tag: 'Enterprise · Industry Project',
    period: '2024 – 2025',
    desc: 'An Electronic Medical Record system to digitize patient data and streamline clinical workflows, developed at Xenosys Software Solutions.',
    bullets: [
      'Patient data digitization',
      'Clinical workflow automation',
      'Healthcare delivery optimization',
      'Secure medical record management',
    ],
    tags: ['C#', '.NET Core', 'SQL Server', 'ASP.NET MVC', 'Entity Framework'],
    privateProject: true,
  },
  {
    code: 'DWG-05',
    title: 'ERP Platform Modules',
    tag: 'Enterprise · Industry Project',
    period: '2026 – Present',
    desc: 'Healthcare and education ERP modules developed at X365 as part of a larger enterprise platform.',
    bullets: [
      'Healthcare ERP modules',
      'Education ERP system with CRM and digital credential issuance',
      'Business workflow automation',
      'Database performance optimization',
    ],
    tags: ['C#', 'ASP.NET Core', '.NET Web API', 'SQL Server', 'Azure'],
    privateProject: true,
  },
  {
    code: 'DWG-06',
    title: 'Portfolio Website',
    tag: 'Frontend · Personal Project',
    period: '2026',
    desc: 'A personal portfolio with a drafting-sheet design, cyanotype (dark) and diazo (light) themes, and a responsive CSS Modules setup.',
    bullets: [
      'Custom drafting-sheet design system',
      'Cyanotype (dark) / diazo (light) themes',
      'Responsive CSS Modules architecture',
      'Performance optimized with Next.js',
    ],
    tags: ['Next.js', 'React', 'CSS Modules', 'JavaScript'],
    github: 'https://github.com/kulindupr',
  },
  {
    code: 'DWG-07',
    title: 'SL24 CMS — News Content Management System',
    tag: 'Full Stack · Client Project (In Development)',
    period: '2026 – Present',
    desc: 'A news publishing CMS with a separate admin panel and public site, covering article authoring, galleries, scheduled publishing, categories/tags and soft-delete recovery.',
    bullets: [
      'Rich-text editor with drafts, scheduling and live publishing',
      'Role-based access for journalists, editors and managers',
      'Slug management with duplicate-URL detection',
      'Soft-delete with restore and a public SEO-optimized site',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'ASP.NET Core', 'C#', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-08',
    title: 'NEXOS — Multi-Tenant Enterprise Platform',
    tag: 'Enterprise · Personal Project (In Development)',
    period: '2026 – Present',
    desc: 'An enterprise SaaS platform kernel with multi-tenancy, RBAC and a unified data layer, in early implementation.',
    bullets: [
      'Multi-tenant architecture with Postgres row-level security',
      'RBAC permission matrix with per-tenant roles',
      'Unified data layer via an entity registry',
      'Supabase-backed auth and tenant provisioning',
    ],
    tags: ['Node.js', 'Express', 'Prisma', 'Supabase', 'PostgreSQL', 'React', 'TypeScript', 'Vite'],
    privateProject: true,
  },
  {
    code: 'DWG-09',
    title: 'Christell Clinic Platform',
    tag: 'Enterprise · Industry Project',
    period: '2026 – Present',
    desc: 'A multi-module healthcare platform for a dental/clinic chain, covering patient EMR, billing, CRM, reporting, and a customer web portal with a companion mobile app, developed at X365.',
    bullets: [
      'Dental/clinic EMR and patient records',
      'Point-of-sale billing and CRM modules',
      'Customer web portal and React Native mobile app',
      'Operational reporting dashboard',
    ],
    tags: ['C#', 'ASP.NET Core', 'Next.js', 'React Native', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-10',
    title: 'Laksala Retail ERP Suite',
    tag: 'Enterprise · Industry Project',
    period: '2025',
    desc: 'A suite of retail ERP systems for a national retail chain, covering point-of-sale, HR, inventory and accounting, developed at Xenosys Software Solutions.',
    bullets: [
      'Corporate POS and billing system',
      'HR information system (HRIS)',
      'Stock/inventory and barcode management',
      'Accounting module integration',
    ],
    tags: ['C#', 'ASP.NET', 'Entity Framework', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-11',
    title: 'Xenosys Support System',
    tag: 'Enterprise · Industry Project',
    period: '2025',
    desc: 'An internal helpdesk and ticketing system for managing support requests, developed at Xenosys Software Solutions.',
    bullets: [
      'Ticket creation and lifecycle tracking',
      'Role-based support workflows',
      'Layered architecture with EF Core data access',
    ],
    tags: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-12',
    title: 'Leeds CRM',
    tag: 'Enterprise · Industry Project',
    period: '2026',
    desc: 'A customer relationship management system built for a client at X365.',
    bullets: [
      'Customer and lead management',
      'ASP.NET MVC layered architecture',
      'SQL Server data layer with Entity Framework',
    ],
    tags: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-13',
    title: 'Leeds School Registration System',
    tag: 'Enterprise · Industry Project',
    period: '2025 – 2026',
    desc: 'A school/campus registration and management system built at X365.',
    bullets: [
      'Student registration and records management',
      'ASP.NET MVC layered architecture',
      'SQL Server data layer with Entity Framework',
    ],
    tags: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL Server'],
    privateProject: true,
  },
  {
    code: 'DWG-14',
    title: 'ByChina E-Commerce Platform',
    tag: 'Enterprise · Industry Project',
    period: '2025',
    desc: 'An e-commerce platform built at Xenosys Software Solutions.',
    bullets: [
      'Product catalog and order management',
      'Layered ASP.NET architecture with EF Core',
      'SQL Server data layer',
    ],
    tags: ['C#', 'ASP.NET', 'Entity Framework', 'SQL Server'],
    privateProject: true,
  },
]

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
      <span className="h-[2px] w-5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_2px_var(--neon-glow)]" />
      {children}
    </div>
  )
}

export default function Projects() {
  return (
    <main className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute -top-20 left-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent-blue)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] top-[320px] h-[380px] w-[380px] rounded-full bg-[var(--accent-violet)]/20 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-10">
        <Reveal>
          <SectionLabel>Portfolio</SectionLabel>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl">
            Featured <span className="neon-text">Projects</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            A curated showcase of real-world projects, from enterprise ERP systems to
            AI-powered chatbots and full-stack e-commerce platforms.
          </p>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.code} delay={(i % 2) * 0.08}>
              <TiltCard max={4} className="neon-card flex h-full flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
                    {p.code}
                  </span>
                  <span className="text-[10px] font-medium text-[var(--text-muted)]">{p.period}</span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)]">{p.title}</h3>
                <p className="-mt-2 text-xs font-medium text-[var(--accent-blue)]">{p.tag}</p>

                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{p.desc}</p>

                <ul className="flex flex-col gap-1.5">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent-blue)]" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--bg-card-hover)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-2 pt-1">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-button inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-blue)]"
                    >
                      <SiGithub className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {p.privateProject && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]">
                      <Lock className="h-3.5 w-3.5" />
                      Private / Internal
                    </span>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <Reveal>
          <div className="neon-card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Have a project in mind?</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Let's collaborate and turn your idea into reality.
              </p>
            </div>
            <a
              href="/contact"
              className="neon-button inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
