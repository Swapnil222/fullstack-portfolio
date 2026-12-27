import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  Layers,
  Rocket,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { ENTERPRISE_CASE_STUDIES, PROJECTS } from '../data/portfolioData'

const CATEGORIES = ['All', 'Frontend', 'Full Stack']

const ROADMAP_STEPS = [
  { step: '01', label: 'Full Stack Portfolio', state: 'Live' },
  { step: '02', label: 'STMS (Node + MongoDB)', state: 'Building' },
  { step: '03–05', label: 'Upcoming Full Stack Builds', state: 'Planned' },
]

const ENTERPRISE_ICONS = {
  Building2,
  Users,
}

const PROJECT_ICONS = {
  'developer-portfolio': Rocket,
  'stms-project': Layers,
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedId, setExpandedId] = useState(null)

  const getCategoryCount = (category) =>
    category === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.category === category).length

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  const toggleDetails = (id) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <motion.section
      id="projects"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 · Enterprise &amp; Personal Work</span>
          <h2>Project Case Studies</h2>
          <p>
            Enterprise software systems built at Unicode Systems alongside my active full-stack
            showcase projects.
          </p>
        </div>

        {/* Enterprise Case Studies (Unicode Systems) */}
        <div className="subsection-head">
          <div>
            <span className="subsection-kicker">Unicode Systems · Professional Experience</span>
            <h3>Enterprise Software Case Studies</h3>
          </div>
          <span className="subsection-note">
            Structured from verified project scope &amp; contributions
          </span>
        </div>

        <div className="enterprise-grid">
          {ENTERPRISE_CASE_STUDIES.map((study, index) => {
            const StudyIcon = ENTERPRISE_ICONS[study.icon] || Building2
            const isSky = study.accent === 'sky'
            const spotlightColor = isSky
              ? 'rgba(56, 189, 248, 0.16)'
              : 'rgba(0, 212, 170, 0.16)'

            return (
              <SpotlightCard
                key={study.id}
                as="article"
                spotlightColor={spotlightColor}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={`enterprise-card ${
                  isSky ? 'enterprise-card--sky' : 'enterprise-card--cyan'
                }`}
              >
                <div className="enterprise-body">
                  {/* 1. Project Title & Domain */}
                  <div className="enterprise-top">
                    <div className="enterprise-id-row">
                      <span
                        className={`enterprise-icon ${
                          isSky ? 'enterprise-icon--sky' : 'enterprise-icon--cyan'
                        }`}
                        aria-hidden="true"
                      >
                        <StudyIcon size={22} />
                      </span>
                      <div>
                        <span className="enterprise-code">{study.code}</span>
                        <span className="enterprise-company">
                          {study.company} · {study.role}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`domain-pill ${
                        isSky ? 'domain-pill--sky' : 'domain-pill--cyan'
                      }`}
                    >
                      {study.domain}
                    </span>
                  </div>

                  <h3 className="enterprise-title">{study.title}</h3>

                  {/* 2. Business Overview */}
                  <div className="case-block">
                    <h4 className="case-label">
                      <ClipboardCheck size={14} />
                      Business Overview
                    </h4>
                    <p className="muted-text">{study.businessOverview}</p>
                  </div>

                  {/* 3. Business Objectives */}
                  <div className="case-block">
                    <h4 className="case-label">
                      <Target size={14} />
                      Business Objectives
                    </h4>
                    <ul className="case-list">
                      {study.businessObjectives.map((objective) => (
                        <li key={objective}>{objective}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. Major Functional Areas */}
                  <div className="case-block">
                    <h4 className="case-label">
                      <Workflow size={14} />
                      Major Functional Areas
                    </h4>
                    <div className="functional-grid">
                      {study.functionalAreas.map((area) => (
                        <span key={area} className="functional-pill">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 5. My Role & Contributions */}
                  <div className="case-block">
                    <h4 className="case-label">
                      <CheckCircle2 size={14} />
                      My Role &amp; Contributions ({study.role})
                    </h4>
                    <ul className="case-list case-list--checks">
                      {study.contributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 6. Technology Stack */}
                  <div className="case-block case-block--footer">
                    <h4 className="case-label">
                      <Layers size={14} />
                      Technology Stack
                    </h4>
                    <div className="project-stack">
                      {study.stack.map((tech) => (
                        <span key={tech} className="stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="case-verification">
                      <ShieldCheck size={13} />
                      <span>{study.verificationNote}</span>
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            )
          })}
        </div>

        {/* Active & Upcoming Showcase Builds */}
        <div className="subsection-head subsection-head--spaced">
          <div>
            <span className="subsection-kicker">GitHub Showcase · 5-Project Track</span>
            <h3>Active &amp; Upcoming Builds</h3>
          </div>
        </div>

        <div className="roadmap-strip" aria-label="5-project showcase roadmap">
          {ROADMAP_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              className="roadmap-step"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
            >
              <span className="roadmap-num">{item.step}</span>
              <span className="roadmap-name">{item.label}</span>
              <span
                className={`roadmap-state ${
                  item.state === 'Live'
                    ? 'roadmap-state--live'
                    : item.state === 'Building'
                      ? 'roadmap-state--building'
                      : ''
                }`}
              >
                {item.state}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter showcase builds by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'filter-btn--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterActive"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-btn-content">
                  <span>{category}</span>
                  <span className="filter-count">{getCategoryCount(category)}</span>
                </span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = PROJECT_ICONS[project.id] || Layers
              const isExpanded = expandedId === project.id

              return (
                <SpotlightCard
                  key={project.id}
                  as="article"
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={`project-card ${
                    project.status === 'Live Build' ? 'project-card--featured' : ''
                  }`}
                >
                  <div className="project-card-body">
                    <div className="project-top">
                      <div className="project-icon-wrap" aria-hidden="true">
                        <Icon size={22} />
                      </div>
                      <div className="project-badges">
                        <span className="slot-badge">{project.slot}</span>
                        <span
                          className={`status-pill ${
                            project.status === 'Live Build' ? 'status-pill--live' : ''
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>

                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-meta-block">
                      <p>
                        <strong>Problem:</strong> {project.problem}
                      </p>
                      <p>
                        <strong>Outcome:</strong> {project.outcome}
                      </p>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="project-details"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                        >
                          <p>
                            <strong>My Role:</strong> {project.role}
                          </p>
                          <p>
                            <strong>Architecture:</strong> {project.architecture}
                          </p>
                          <div>
                            <strong>Key Engineering Decisions:</strong>
                            <ul className="decision-list">
                              {project.decisions.map((decision) => (
                                <li key={decision}>{decision}</li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="project-footer">
                      <button
                        type="button"
                        className="details-toggle"
                        aria-expanded={isExpanded}
                        onClick={() => toggleDetails(project.id)}
                      >
                        <ChevronRight
                          size={16}
                          className={`chevron-icon ${isExpanded ? 'chevron-icon--open' : ''}`}
                        />
                        {isExpanded ? 'Hide Architecture' : 'View Architecture'}
                      </button>

                      <div className="project-links">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="icon-link"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <GitHubIcon size={16} />
                            <span>Code</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            className="icon-link"
                            aria-label={`Open ${project.title} demo`}
                          >
                            <ExternalLink size={16} />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Projects
