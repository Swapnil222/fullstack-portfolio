import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { ABOUT_DATA } from '../data/portfolioData'

const About = () => {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 · About</span>
          <h2>Engineering Focus &amp; Approach</h2>
          <p>{ABOUT_DATA.summary}</p>
        </div>

        <div className="about-grid">
          <SpotlightCard className="about-story" as="article">
            <h3>How I Build</h3>
            {ABOUT_DATA.story.map((paragraph, index) => (
              <p key={index} className="muted-text">
                {paragraph}
              </p>
            ))}

            <div className="chip-list" aria-label="Core technologies">
              {ABOUT_DATA.coreTags.map((tag, index) => (
                <motion.span
                  key={tag}
                  className="skill-chip"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  whileHover={{ y: -2 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </SpotlightCard>

          <div className="about-pillars">
            {ABOUT_DATA.pillars.map((pillar, index) => (
              <SpotlightCard
                key={pillar.title}
                className="pillar-card"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -2 }}
              >
                <div className="pillar-layout">
                  <div className="pillar-icon">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p className="muted-text">{pillar.detail}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About
