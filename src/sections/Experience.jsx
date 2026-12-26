import { motion } from 'motion/react'
import { Briefcase } from 'lucide-react'

const Experience = () => {
  return (
    <motion.section className="experience" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h2>Professional Experience</h2>
          <p>5+ years of professional software engineering experience</p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Senior Software Engineer</h3>
              <p className="company">[Company Name]</p>
              <p className="date">[YYYY - YYYY]</p>
              <p>
                {[{ role: 'Led full-cycle development of enterprise applications', impact: 'Improved system performance by [metric]', technologies: '[React, Node.js, MongoDB]' }]}
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Software Engineer</h3>
              <p className="company">[Company Name]</p>
              <p className="date">[YYYY - YYYY]</p>
              <p>
                {[{ role: 'Designed and implemented microservices architecture', impact: 'Reduced deployment time by [metric]', technologies: '[Node.js, Express, Docker]' }]}
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Junior Developer</h3>
              <p className="company">[Company Name]</p>
              <p className="date">[YYYY - YYYY]</p>
              <p>
                {[{ role: 'Built responsive web interfaces', impact: 'Increased user engagement by [metric]', technologies: '[HTML, CSS, React]' }]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default Experience