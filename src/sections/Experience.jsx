import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase } from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { EXPERIENCE } from '../data/portfolioData'

const Experience = () => {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  })
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <motion.section
      id="experience"
      className="section section--alt"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 · Journey</span>
          <h2>Experience &amp; Engineering Track</h2>
          <p>Hands-on frontend development, refactoring, and project delivery milestones.</p>
        </div>

        <div ref={timelineRef} className="timeline">
          <div className="timeline-rail-track" aria-hidden="true">
            <motion.div className="timeline-rail-fill" style={{ scaleY: railScaleY }} />
          </div>

          {EXPERIENCE.map((item, index) => (
            <motion.article
              key={item.role}
              className="timeline-item"
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={15} />
              </div>

              <SpotlightCard className="timeline-card" whileHover={{ y: -2 }}>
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
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Experience
