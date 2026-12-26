import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { ABOUT_DATA } from '../data/portfolioData'

const About = () => {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 · About</span>
          <h2>Engineering Focus &amp; Approach</h2>
          <p>{ABOUT_DATA.summary}</p>
        </div>

        <div className="about-grid">
          <div className="about-story card">
            <h3>How I Build</h3>
            {ABOUT_DATA.story.map((paragraph, index) => (
              <p key={index} className="muted-text">
                {paragraph}
              </p>
            ))}

            <div className="chip-list" aria-label="Core technologies">
              {ABOUT_DATA.coreTags.map((tag) => (
                <span key={tag} className="skill-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="about-pillars">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div key={pillar.title} className="card pillar-card">
                <div className="pillar-icon">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3>{pillar.title}</h3>
                  <p className="muted-text">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About
