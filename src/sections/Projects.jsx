import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, Database, ExternalLink, Layers, Rocket } from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { PROJECTS } from '../data/portfolioData'

const CATEGORIES = ['All', 'Frontend', 'Full Stack']

const ROADMAP_STEPS = [
  { step: '01', label: 'Full Stack Portfolio', state: 'Live' },
  { step: '02', label: 'STMS (Node + MongoDB)', state: 'Building' },
  { step: '03–05', label: 'Upcoming Full Stack Builds', state: 'Planned' },
]

const PROJECT_ICONS = {
  'developer-portfolio': Rocket,
  'rtms-project': Database,
  'ces-project': Layers,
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
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 · Work &amp; Roadmap</span>
          <h2>Featured Projects</h2>
          <p>
            Selected production work and active full-stack builds—showcasing verified React
            engineering alongside my ongoing backend architecture projects.
          </p>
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

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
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
