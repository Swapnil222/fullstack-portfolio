import { motion } from 'motion/react'
import { Accessibility, Code2, FolderGit2, Layout, ShieldCheck, Zap } from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PRINCIPLES } from '../data/portfolioData'

const PRINCIPLE_ICONS = {
  Code2,
  Layout,
  Zap,
  Accessibility,
  ShieldCheck,
  FolderGit2,
}

const Principles = () => {
  return (
    <motion.section
      id="principles"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 · Standards</span>
          <h2>Engineering Principles</h2>
          <p>How I keep React codebases clean, accessible, and easy for teams to maintain.</p>
        </div>

        <div className="principles-grid">
          {PRINCIPLES.map((item, index) => {
            const Icon = PRINCIPLE_ICONS[item.icon] || Code2
            return (
              <SpotlightCard
                key={item.title}
                as="article"
                className="principle-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -3 }}
              >
                <div className="principle-inner">
                  <span className="icon-badge principle-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p className="muted-text">{item.description}</p>
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export default Principles
