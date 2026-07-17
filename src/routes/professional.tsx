import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'
import { BookOpen, Briefcase, Calendar, Code2, Layers, Mail, ArrowRight } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/professional')({
  component: Professional,
})

const skillCategories = [
  {
    title: 'AI & Machine Learning',
    description: 'Agentic workflows, retrieval systems, and predictive models',
    skills: ['LLMs', 'RAG', 'AI/ML', 'Python', 'Django', 'Model Context Protocol (MCP)'],
  },
  {
    title: 'Frontend Architecture',
    description: 'Interactive interfaces, data visualizations, and state systems',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'D3.js', 'Chart.js', 'Tailwind', 'Sass', 'PWA', 'Material-UI', 'Angular.js'],
  },
  {
    title: 'Backend & Data Systems',
    description: 'High-throughput APIs, databases, and microservices',
    skills: ['Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'ElasticSearch', 'Socket.io'],
  },
  {
    title: 'DevOps & Tooling',
    description: 'Containerization, cloud infrastructure, and deployment pipelines',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Nginx', 'Git', 'Puppeteer', 'React-Native'],
  },
]

const timeline = [
  {
    year: 'Apr 2020 - Present',
    role: 'Staff Engineer',
    company: 'Conviva',
    details: [
      "Lead the design and evolution of Conviva's enterprise AI engineering platform, building agentic workflows, intelligent coding experiences, and autonomous software engineering capabilities through custom AI agents and workflow orchestration.",
      "Design multi-agent workflows that translate natural language requests into production-ready analytics dashboards, reports, and actionable engineering insights by orchestrating AI agents across enterprise data sources and business workflows.",
      "Architect enterprise analytics platforms serving 200+ enterprise customers, powering revenue-critical video and application observability products while enabling multiple product verticals on a unified platform.",
      "Led the architectural evolution of Conviva's analytics platform from a video-only solution to a unified platform supporting both Video Analytics and App Analytics, delivering the migration with zero customer downtime.",
      "Led two large-scale backend data model migrations for the App Analytics platform, coordinating cross-regional engineering teams without introducing significant customer-facing regressions.",
      "Extended the AI platform with integrations to collaboration platforms, LLM providers, and enterprise systems (Slack, Claude) while contributing to contextual AI capabilities through Model Context Protocol (MCP) and Retrieval-Augmented Generation (RAG).",
      "Provide technical leadership across globally distributed engineering teams through architecture reviews, platform strategy, technical mentoring, and engineering best practices."
    ],
    tags: ['AI Agents', 'LLMs', 'RAG', 'MCP', 'System Design', 'Analytics'],
  },
  {
    year: 'Aug 2015 - Apr 2020',
    role: 'Senior Software Engineer',
    company: 'Penser Analytics',
    details: [
      "Partnered closely with the CTO and CEO to shape product direction, technical strategy, architecture decisions, and engineering execution for the company's analytics platform.",
      "Owned end-to-end product development across the stack—from product discovery and system design to frontend, backend, deployment, customer support, and production operations.",
      "Spearheaded the migration of the flagship analytics platform from AngularJS to React, establishing a modern frontend architecture and reusable component ecosystem that accelerated feature development.",
      "Designed and built interactive analytics dashboards and reusable visualization components, enabling enterprise customers to explore complex business metrics.",
      "Developed scalable backend services and REST APIs using Node.js, improving application architecture through reusable services and shared libraries.",
      "Built one of the company's early conversational chatbot experiences, enabling users to retrieve business insights through natural language interactions."
    ],
    tags: ['React', 'Node.js', 'AngularJS', 'Chatbots', 'API Design'],
  },
  {
    year: 'Aug 2014 - Aug 2015',
    role: 'Software Engineer',
    company: 'Sportskeeda',
    details: [
      "Early adopter of React during its pre-1.0 beta releases, building one of the company's first React applications for real-time sports experiences and helping establish modern frontend development practices.",
      "Designed and developed high-performance live scoring widgets for football and cricket, delivering real-time match updates with low-latency rendering during major sporting events.",
      "Built reusable frontend components and application architecture that powered sports microsites across 30+ sports categories, accelerating feature development.",
      "Improved application performance, browser compatibility, and responsive user experiences across desktop and mobile platforms."
    ],
    tags: ['React.js', 'Realtime Data', 'High-Traffic Web', 'Mobile Responsive'],
  },
  {
    year: '2013 - 2014',
    role: 'Software Engineering Intern',
    company: 'Applied Cognition Systems',
    details: [
      "Completed a software engineering internship while pursuing an M.Sc. (Tech) in Embedded Systems, contributing to the development of browser-based applications using modern HTML5 technologies.",
      "Contributed to the development of a healthcare platform, building browser-based applications that improved usability and responsiveness for healthcare workflows.",
      "Developed reusable Single Page Application frameworks using Vanilla JavaScript before modern frontend frameworks became mainstream.",
      "Built interactive web applications leveraging HTML5 APIs including IndexedDB, WebSockets, and Web Workers to deliver responsive offline-capable experiences."
    ],
    tags: ['Vanilla JS', 'WebSockets', 'Web Workers', 'IndexedDB', 'HTML5 APIs'],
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
                <Code2 size={15} /> Professional
              </p>
              <h1>
                Building <span>impactful</span> software
              </h1>
              <p className="lead-text">
                Staff Engineer with <strong>12+ years</strong> of hands-on experience in the web ecosystem. 
                Currently designing AI-driven analytics, advanced search pipelines, and agentic integrations at Conviva.
              </p>
              <div className="hero-actions">
                <a href="mailto:saajan.sn@gmail.com" className="primary-cta-btn">
                  <Mail size={16} /> Get in Touch
                </a>
                <Link to="/professional/blog" className="secondary-cta-btn">
                  <BookOpen size={16} /> Read Engineering Blog <ArrowRight size={14} className="hover-arrow" />
                </Link>
              </div>
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Layers size={18} /> Technical Capabilities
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
              <div className="professional-timeline">
                {timeline.map((item, index) => (
                  <article key={`${item.year}-${item.role}`} className="timeline-node">
                    <div className="timeline-spine">
                      <div className="timeline-dot">
                        <span className="dot-pulse" />
                      </div>
                      {index < timeline.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-card glass-panel-inner">
                      <span className="timeline-year">{item.year}</span>
                      <h3>{item.role}</h3>
                      <h4 className="timeline-company">{item.company}</h4>
                      <ul className="timeline-details">
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx}>{detail}</li>
                        ))}
                      </ul>
                      <div className="timeline-tags">
                        {item.tags.map((tag) => (
                          <span key={tag} className="timeline-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="content-section glass-panel">
              <h2>
                <Briefcase size={18} /> Academic History
              </h2>
              <div className="education-grid">
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Postgraduate</span>
                    <span className="education-year">2012 – 2014</span>
                  </div>
                  <h3>M.Sc. (Tech) – Embedded Systems</h3>
                  <p className="school">Manipal University</p>
                  <p className="edu-desc">Advanced software engineering, distributed systems, embedded architectures, and control logic.</p>
                </article>
                <article className="education-card glass-panel-inner">
                  <div className="education-header">
                    <span className="degree-badge">Graduate</span>
                    <span className="education-year">2008 – 2012</span>
                  </div>
                  <h3>Bachelor of Engineering – Electronics &amp; Communication</h3>
                  <p className="school">K.V.G College of Engineering, Sullia</p>
                  <p className="edu-desc">Signal processing, system automation, logic design, and basic computing principles.</p>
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
