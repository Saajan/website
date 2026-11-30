import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Code2,
  Cpu,
  Layers,
  Mail,
  Rocket,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import {
  TimelineRulerBlock,
  type TimelineRulerItem,
} from '@/components/custom/blocks/TimelineRulerBlock'

export const Route = createFileRoute('/professional')({
  component: Professional,
})

const skillCategories = [
  {
    title: 'AI Platforms',
    description: 'Agentic workflows, tool execution, evaluations, and retrieval pipelines',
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
    title: 'Frontend',
    description: 'Reusable component systems, data visualization, and E2E testing',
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
    title: 'Backend & Data',
    description: 'Node.js & Python services, APIs, real-time sockets, and job queues',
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
    title: 'Platform & Delivery',
    description: 'Cloud infrastructure, CI/CD automation, troubleshooting, and observability',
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

const renderTags = (tags: string[]) => (
  <div className="timeline-tags">
    {tags.map((tag) => (
      <span key={tag} className="timeline-tag">
        {tag}
      </span>
    ))}
  </div>
)

const careerMilestones: TimelineRulerItem[] = [
  {
    id: 'conviva-staff',
    date: '2024 – Now',
    tag: 'Conviva',
    title: 'Staff Engineer',
    icon: Sparkles,
    value: 'Nexa',
    delta: 'AI Agent Platform',
    description:
      "Production AI agent platform for analytics reports, shared orchestration, and cross-regional full-stack architecture.",
    highlights: [
      "Lead architecture and development for Nexa; built the workflow prototype informing migration from Google ADK to the Pi Coding Agent harness",
      'Helped build a shared orchestration framework across web, Slack, and Microsoft Teams with BullMQ scheduled reports and email delivery',
      'Set up sandboxed workspaces for agent runs to isolate tool execution and generated files from the host and other runs',
      'Built a RAG documentation service, agent evaluations, and execution tracing to measure answer quality and diagnose tool failures',
      'Served as customer zero for AEI (Agentic Analytics); own React/TypeScript/Node/Koa architecture across India, US & China and support SOC 2 / ISO audit readiness',
    ],
    content: renderTags([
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
    date: '2020 – 2024',
    tag: 'Conviva',
    title: 'Senior Software Engineer',
    icon: Layers,
    value: 'Zero',
    delta: 'Downtime Migration',
    description:
      'Unified Video & App Analytics migration, core dashboards, docs CI/CD, and monolith decomposition.',
    highlights: [
      'Extended Video Analytics to support App Analytics by reusing React components and adding a server-side schema adapter with zero customer downtime',
      "Set up Conviva's documentation suite and built a CI/CD pipeline on Vercel to automate deployments",
      'Built core Video Analytics dashboard features using React, Redux-Saga, and Node.js in partnership with Product',
      'Helped migrate a legacy Django monolith into independently deployed services with automated CI/CD',
    ],
    content: renderTags(['React', 'Redux-Saga', 'Node.js', 'Django', 'Vercel', 'CI/CD']),
  },
  {
    id: 'penser-senior',
    date: '2017 – 2020',
    tag: 'Penser Analytics',
    title: 'Senior Software Engineer',
    icon: Rocket,
    value: 'Sherlock',
    delta: 'Analytics Platform',
    description:
      'Enterprise analytics platform architecture, AngularJS-to-React migration, and shared Node.js services.',
    highlights: [
      'Partnered with the CTO and CEO on architecture, technology choices, and delivery for Sherlock',
      'Led migration from AngularJS to React with feature modules, reusable visualizations, and consistent state-management patterns',
      'Built a shared Node.js API framework and helped move the monolith toward separately deployed services with automated CI/CD',
      'Contributed to a chatbot surfacing analytics insights using Microsoft Bot Framework',
    ],
    content: renderTags(['React', 'AngularJS', 'Node.js', 'CI/CD', 'Bot Framework']),
  },
  {
    id: 'penser-se2',
    date: '2015 – 2017',
    tag: 'Penser Analytics',
    title: 'Software Engineer II',
    icon: BarChart3,
    value: '2 yrs',
    delta: 'Full-Stack & APIs',
    description:
      'Interactive data-exploration dashboards and multi-stack REST APIs across Node.js and Python.',
    highlights: [
      'Built dashboard views and charts helping customers explore large datasets and answer business questions',
      'Designed REST endpoints with Node.js, Koa, Express, Sequelize, and MySQL',
      'Contributed to backend service development with Python, Django, and Flask',
    ],
    content: renderTags(['Node.js', 'Koa', 'Express', 'Sequelize', 'MySQL', 'Django', 'Flask']),
  },
  {
    id: 'sportskeeda',
    date: '2014 – 2015',
    tag: 'Sportskeeda',
    title: 'Software Engineer',
    icon: Trophy,
    value: '30+',
    delta: 'Sports Microsites',
    description:
      'Responsive sports microsites, real-time React live scoreboards, and internal publishing tools.',
    highlights: [
      'Created a reusable microsite skeleton for 30+ sports, responsive across screen sizes and browsers',
      'Built React-based live scoreboards for football and cricket with real-time updates and low-latency rendering',
      'Developed internal editorial and publishing tools using WordPress, PHP, and MySQL',
    ],
    content: renderTags(['React', 'Realtime Data', 'WordPress', 'PHP', 'MySQL']),
  },
  {
    id: 'applied-cognition',
    date: '2013 – 2014',
    tag: 'Applied Cognition Systems',
    title: 'Software Engineering Intern',
    icon: Cpu,
    value: 'HTML5',
    delta: 'Vanilla JS SPA',
    description:
      'Custom Vanilla JS SPA framework for interactive healthcare apps and responsive web sites.',
    highlights: [
      'Built a vanilla JavaScript framework for single-page applications using IndexedDB, WebSockets, and Web Workers for interactive healthcare applications',
      'Developed and customized responsive WordPress sites and reusable content components',
    ],
    content: renderTags(['Vanilla JS', 'IndexedDB', 'WebSockets', 'Web Workers', 'WordPress']),
  },
]

function Professional() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isInBlog = pathname.startsWith('/professional/blog')

  return (
    <>
      <Navbar />
      <main className={`page page-professional ${isInBlog ? 'page-blog' : ''}`}>
        {isInBlog ? (
          <div className="blog-outlet-wrapper">
            <Outlet />
          </div>
        ) : (
          <>
            <section className="hero-section glass-panel">
              <div className="section-glow-glow pro-glow" />
              <p className="eyebrow">
                <Code2 size={15} /> Staff Software Engineer | Full-Stack &amp; AI Platforms
              </p>
              <h1>
                Building <span>impactful</span> software
              </h1>
              <p className="lead-text">
                Staff Software Engineer with <strong>12+ years</strong> building enterprise products
                and platforms across React and TypeScript frontends, Node.js services, and shared
                infrastructure. Currently focused on building agentic systems end to end, from
                orchestration, tools, and retrieval to user-facing workflows and production
                operations.
              </p>
              <div className="hero-actions">
                <a href="mailto:saajan.sn@gmail.com" className="primary-cta-btn">
                  <Mail size={16} /> Get in Touch
                </a>
                <Link to="/professional/blog" className="secondary-cta-btn">
                  <BookOpen size={16} /> Read Engineering Blog{' '}
                  <ArrowRight size={14} className="hover-arrow" />
                </Link>
              </div>
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Layers size={18} /> Technical Skills
              </h2>
              <div className="skills-categorized-grid">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="skill-cat-card">
                    <h4>{cat.title}</h4>
                    <p className="skill-cat-desc">{cat.description}</p>
                    <div className="chips">
                      {cat.skills.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Calendar size={18} /> Career Journey
              </h2>
              <TimelineRulerBlock items={careerMilestones} defaultIndex={0} />
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Award size={18} /> Awards &amp; Recognition
              </h2>
              <div className="education-grid">
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Hackathon</span>
                    <span className="education-year">2022</span>
                  </div>
                  <h3>Conviva Engineering Hackathon — 2nd Place</h3>
                  <p className="school">Conviva</p>
                  <p className="edu-desc">
                    Recognized for innovative engineering solutions and rapid product prototyping.
                  </p>
                </article>
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Hackathon</span>
                    <span className="education-year">2021</span>
                  </div>
                  <h3>Conviva Engineering Hackathon — 3rd Place</h3>
                  <p className="school">Conviva</p>
                  <p className="edu-desc">
                    Awarded for creative technical execution during the annual engineering hackathon.
                  </p>
                </article>
              </div>
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Briefcase size={18} /> Education
              </h2>
              <div className="education-grid">
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Postgraduate</span>
                    <span className="education-year">2012 – 2014</span>
                  </div>
                  <h3>M.Sc. (Tech), Embedded Systems</h3>
                  <p className="school">Manipal University</p>
                  <p className="edu-desc">
                    Advanced software engineering, distributed systems, embedded architectures, and
                    control logic.
                  </p>
                </article>
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Graduate</span>
                    <span className="education-year">2008 – 2012</span>
                  </div>
                  <h3>B.E., Electronics &amp; Communication</h3>
                  <p className="school">K.V.G. College of Engineering</p>
                  <p className="edu-desc">
                    Signal processing, system automation, logic design, and core engineering
                    fundamentals.
                  </p>
                </article>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
