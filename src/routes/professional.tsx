import { useState } from 'react'
import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'
import { ArrowRight, Mail } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { formatPostDate, posts } from '../blog/professional/posts'
import {
  TimelineRulerBlock,
  type TimelineRulerItem,
} from '@/components/custom/blocks/TimelineRulerBlock'

export const Route = createFileRoute('/professional')({
  component: Professional,
})

interface SkillCategory {
  id: string
  title: string
  description: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI platforms',
    description: 'Agentic workflows, sandboxed tool execution, evaluations, and retrieval pipelines.',
    skills: [
      'Pi Coding Agent',
      'Google ADK',
      'LangGraph',
      'LangChain',
      'MCP',
      'RAG',
      'Tool Execution',
      'Workflow Orchestration',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Reusable component systems, analytics visualizations, and end-to-end testing.',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'Tailwind CSS',
      'React Query',
      'Redux / Redux-Saga',
      'TanStack Router',
      'Ant Design',
      'Playwright E2E',
    ],
  },
  {
    id: 'backend',
    title: 'Backend and data',
    description: 'Node.js and Python services, APIs, real-time sockets, and background job queues.',
    skills: [
      'Node.js',
      'Koa',
      'Express',
      'Python (Django, Flask)',
      'REST',
      'GraphQL',
      'WebSockets',
      'Sequelize',
      'MySQL',
      'MongoDB',
      'Elasticsearch',
      'BullMQ',
    ],
  },
  {
    id: 'platform',
    title: 'Platform and delivery',
    description: 'Cloud infrastructure, CI/CD automation, production troubleshooting, and observability.',
    skills: [
      'AWS EC2',
      'S3',
      'Route 53',
      'Lambda',
      'DynamoDB',
      'Docker',
      'Nginx',
      'Vercel',
      'CI/CD',
      'GitHub Actions',
      'CircleCI',
    ],
  },
]

const renderStackLine = (items: string[]) => items.join(' · ')

const careerMilestones: TimelineRulerItem[] = [
  {
    id: 'conviva-staff',
    date: '2024-Now',
    tag: 'Conviva',
    title: 'Staff Engineer',
    value: 'Nexa',
    delta: 'AI agent platform',
    description:
      'Production AI agent platform for analytics reports, shared orchestration, and cross-regional full-stack architecture.',
    highlights: [
      'Lead architecture and development for Nexa; built the workflow prototype informing migration from Google ADK to the Pi Coding Agent harness',
      'Helped build a shared orchestration framework across web, Slack, and Microsoft Teams with BullMQ scheduled reports and email delivery',
      'Set up sandboxed workspaces for agent runs to isolate tool execution and generated files from the host and other runs',
      'Built a RAG documentation service, agent evaluations, and execution tracing to measure answer quality and diagnose tool failures',
      'Served as customer zero for AEI (Agentic Analytics); own React/TypeScript/Node/Koa architecture across India, US, and China and support SOC 2 / ISO audit readiness',
    ],
    content: renderStackLine([
      'Pi Coding Agent',
      'Google ADK',
      'RAG',
      'BullMQ',
      'React',
      'TypeScript',
      'Koa',
      'SOC 2',
    ]),
  },
  {
    id: 'conviva-senior',
    date: '2020-2024',
    tag: 'Conviva',
    title: 'Senior Software Engineer',
    value: 'Zero',
    delta: 'Downtime migration',
    description:
      'Unified Video and App Analytics migration, core dashboards, documentation CI/CD, and monolith decomposition.',
    highlights: [
      'Extended Video Analytics to support App Analytics by reusing React components and adding a server-side schema adapter with zero customer downtime',
      'Set up Conviva documentation suite and built a CI/CD pipeline on Vercel to automate deployments',
      'Built core Video Analytics dashboard features using React, Redux-Saga, and Node.js in partnership with Product',
      'Helped migrate a legacy Django monolith into independently deployed services with automated CI/CD',
    ],
    content: renderStackLine(['React', 'Redux-Saga', 'Node.js', 'Django', 'Vercel', 'CI/CD']),
  },
  {
    id: 'penser-senior',
    date: '2017-2020',
    tag: 'Penser Analytics',
    title: 'Senior Software Engineer',
    value: 'Sherlock',
    delta: 'Analytics platform',
    description:
      'Enterprise analytics platform architecture, AngularJS-to-React migration, and shared Node.js services.',
    highlights: [
      'Partnered with the CTO and CEO on architecture, technology choices, and delivery for Sherlock',
      'Led migration from AngularJS to React with feature modules, reusable visualizations, and consistent state-management patterns',
      'Built a shared Node.js API framework and helped move the monolith toward separately deployed services with automated CI/CD',
      'Contributed to a chatbot surfacing analytics insights using Microsoft Bot Framework',
    ],
    content: renderStackLine(['React', 'AngularJS', 'Node.js', 'CI/CD', 'Bot Framework']),
  },
  {
    id: 'penser-se2',
    date: '2015-2017',
    tag: 'Penser Analytics',
    title: 'Software Engineer II',
    value: 'Full-stack',
    delta: 'Data exploration and APIs',
    description:
      'Interactive data-exploration dashboards and multi-stack REST APIs across Node.js and Python.',
    highlights: [
      'Built dashboard views and charts helping customers explore large datasets and answer business questions',
      'Designed REST endpoints with Node.js, Koa, Express, Sequelize, and MySQL',
      'Contributed to backend service development with Python, Django, and Flask',
    ],
    content: renderStackLine(['Node.js', 'Koa', 'Express', 'Sequelize', 'MySQL', 'Django', 'Flask']),
  },
  {
    id: 'sportskeeda',
    date: '2014-2015',
    tag: 'Sportskeeda',
    title: 'Software Engineer',
    value: '30+ sites',
    delta: 'Realtime sports web',
    description:
      'Responsive sports microsites, real-time React live scoreboards, and internal publishing tools.',
    highlights: [
      'Created a reusable microsite skeleton for 30+ sports, responsive across screen sizes and browsers',
      'Built React-based live scoreboards for football and cricket with real-time updates and low-latency rendering',
      'Developed internal editorial and publishing tools using WordPress, PHP, and MySQL',
    ],
    content: renderStackLine(['React', 'Realtime Data', 'WordPress', 'PHP', 'MySQL']),
  },
  {
    id: 'applied-cognition',
    date: '2013-2014',
    tag: 'Applied Cognition Systems',
    title: 'Software Engineering Intern',
    value: 'HTML5 SPA',
    delta: 'Vanilla JS framework',
    description:
      'Custom Vanilla JS single-page application framework for interactive healthcare apps and responsive sites.',
    highlights: [
      'Built a vanilla JavaScript framework for single-page applications using IndexedDB, WebSockets, and Web Workers for interactive healthcare applications',
      'Developed and customized responsive WordPress sites and reusable content components',
    ],
    content: renderStackLine(['Vanilla JS', 'IndexedDB', 'WebSockets', 'Web Workers', 'WordPress']),
  },
]

function Professional() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isInBlog = pathname.startsWith('/professional/blog')
  const [selectedStack, setSelectedStack] = useState<string>('all')

  const visibleCategories =
    selectedStack === 'all'
      ? skillCategories
      : skillCategories.filter((category) => category.id === selectedStack)

  const recentPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <Navbar />
      <main className="page-main">
        {isInBlog ? (
          <Outlet />
        ) : (
          <>
            <section className="pro-hero">
              <div className="pro-hero-inner shell">
                <div className="pro-hero-copy">
                  <h1>Systems built to reason and scale</h1>
                  <p className="pro-hero-summary">
                    Staff Software Engineer with 12+ years shipping React frontends, Node.js
                    platforms, and production AI agent workflows at Conviva.
                  </p>
                  <div className="pro-hero-cta-wrap">
                    <a href="mailto:saajan.sn@gmail.com" className="primary-cta">
                      <Mail size={18} aria-hidden="true" />
                      <span>Get in touch</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pro-hero-media" aria-hidden="true">
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Interlocking bronze and frosted sea-glass architectural structure"
                />
                <div className="pro-hero-scrim" />
              </div>
            </section>

            <section className="editorial-band editorial-band-tinted">
              <div className="shell">
                <div className="editorial-band-header">
                  <div>
                    <h2>Career journey</h2>
                    <p className="editorial-band-intro">
                      Scroll, drag, or click any year on the ruler to inspect each role across 12+
                      years of engineering work.
                    </p>
                  </div>
                </div>
                <TimelineRulerBlock items={careerMilestones} defaultIndex={0} />
              </div>
            </section>

            <section className="editorial-band">
              <div className="shell">
                <div className="editorial-band-header">
                  <div>
                    <h2>Technical stack</h2>
                    <p className="editorial-band-intro">
                      End-to-end architecture across agent orchestration, TypeScript interfaces,
                      distributed services, and cloud delivery.
                    </p>
                  </div>

                  <div className="segmented-tabs" role="tablist" aria-label="Filter technical stack">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedStack === 'all'}
                      className="segmented-tab"
                      onClick={() => setSelectedStack('all')}
                    >
                      All domains
                    </button>
                    {skillCategories.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedStack === category.id}
                        className="segmented-tab"
                        onClick={() => setSelectedStack(category.id)}
                      >
                        {category.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="stack-ledger" role="tabpanel">
                  {visibleCategories.map((category) => (
                    <div key={category.id} className="stack-row">
                      <div className="stack-domain">
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                      </div>
                      <p className="stack-items">
                        {category.skills.map((skill, idx) => (
                          <span key={skill}>
                            {idx > 0 ? (
                              <span className="stack-sep" aria-hidden="true">
                                ·
                              </span>
                            ) : null}
                            {skill}
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="editorial-band editorial-band-tinted">
              <div className="shell">
                <div className="editorial-band-header">
                  <h2>Recognition and education</h2>
                </div>

                <div className="credentials-grid">
                  <div>
                    <p className="credentials-col-title">Honors</p>
                    <article className="credential-row">
                      <p className="credential-meta">2022 · Conviva</p>
                      <h3>Conviva Engineering Hackathon, 2nd Place</h3>
                      <p className="credential-desc">
                        Recognized for engineering execution and rapid product prototyping.
                      </p>
                    </article>
                    <article className="credential-row">
                      <p className="credential-meta">2021 · Conviva</p>
                      <h3>Conviva Engineering Hackathon, 3rd Place</h3>
                      <p className="credential-desc">
                        Awarded for creative technical delivery during the annual engineering
                        hackathon.
                      </p>
                    </article>
                  </div>

                  <div>
                    <p className="credentials-col-title">Education</p>
                    <article className="credential-row">
                      <p className="credential-meta">2012-2014 · Manipal University</p>
                      <h3>M.Sc. (Tech), Embedded Systems</h3>
                      <p className="credential-desc">
                        Distributed systems, software engineering, embedded architectures, and
                        control logic.
                      </p>
                    </article>
                    <article className="credential-row">
                      <p className="credential-meta">2008-2012 · K.V.G. College of Engineering</p>
                      <h3>B.E., Electronics and Communication</h3>
                      <p className="credential-desc">
                        Signal processing, system automation, logic design, and core engineering
                        fundamentals.
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </section>

            <section className="editorial-band">
              <div className="shell">
                <div className="editorial-band-header">
                  <div>
                    <h2>Engineering notes</h2>
                    <p className="editorial-band-intro">
                      Practical write-ups on React architecture, system boundaries, and building
                      software that stays maintainable.
                    </p>
                  </div>
                  <Link to="/professional/blog" className="text-action-link">
                    <span>All notes</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                <div className="post-list">
                  {recentPosts.map((post) => (
                    <article key={post.slug} className="post-row">
                      <p className="post-row-date">{formatPostDate(post.date)}</p>
                      <div className="post-row-body">
                        <h3>
                          <Link
                            to="/professional/blog/$blogid"
                            params={{ blogid: post.slug }}
                            className="post-row-title-link"
                          >
                            {post.title}
                          </Link>
                        </h3>
                        <p className="post-row-summary">{post.summary}</p>
                      </div>
                      <Link
                        to="/professional/blog/$blogid"
                        params={{ blogid: post.slug }}
                        className="text-action-link post-row-action"
                      >
                        <span>Read</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
