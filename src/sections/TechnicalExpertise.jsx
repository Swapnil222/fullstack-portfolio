import { motion } from 'motion/react'
import { Cpu, Server, Terminal } from 'lucide-react'
import ArchitectureFlow from '../components/ui/ArchitectureFlow'
import SpotlightCard from '../components/ui/SpotlightCard'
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
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 · Architecture &amp; Skills</span>
          <h2>Technical Expertise</h2>
          <p>
            End-to-end JavaScript engineering—from modular React interfaces to layered Node.js APIs
            and MongoDB data modeling.
          </p>
        </div>

        <ArchitectureFlow />

        <div className="tech-grid">
          {TECH_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Cpu
            return (
              <SpotlightCard
                key={group.id}
                as="article"
                className="tech-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -3 }}
              >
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
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export default TechnicalExpertise
