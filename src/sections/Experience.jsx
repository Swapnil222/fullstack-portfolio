import { motion } from 'motion/react'
import { Briefcase } from 'lucide-react'
import { EXPERIENCE } from '../data/portfolioData'

const Experience = () => {
  return (
    <motion.section
      id="experience"
      className="section section--alt"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 · Journey</span>
          <h2>Experience &amp; Engineering Track</h2>
          <p>Hands-on frontend development, refactoring, and project delivery milestones.</p>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item) => (
            <article key={item.role} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <div className="card timeline-card">
                <div className="timeline-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <p className="muted-text">{item.summary}</p>

                <ul className="timeline-highlights">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="chip-list">
                  {item.tags.map((tag) => (
                    <span key={tag} className="stack-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Experience
