import { motion } from 'motion/react'
import { Cpu, Server, Terminal } from 'lucide-react'
import { TECH_GROUPS } from '../data/portfolioData'

const GROUP_ICONS = {
  frontend: Cpu,
  backend: Server,
  tooling: Terminal,
}

const TechnicalExpertise = () => {
  return (
    <motion.section
      id="expertise"
      className="section section--alt"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 · Skills</span>
          <h2>Technical Expertise</h2>
          <p>Core technologies and engineering tools I use to ship reliable web apps.</p>
        </div>

        <div className="tech-grid">
          {TECH_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Cpu
            return (
              <article key={group.id} className="card tech-card">
                <div className="tech-card-head">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p className="tech-subtitle">{group.subtitle}</p>
                  </div>
                </div>

                <ul className="tech-list">
                  {group.items.map((item) => (
                    <li key={item.name} className="tech-item">
                      <span>{item.name}</span>
                      <span className="tech-level">{item.level}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export default TechnicalExpertise
