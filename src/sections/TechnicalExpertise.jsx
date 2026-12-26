import { motion } from 'motion/react'

const TechnicalExpertise = () => {
  return (
    <motion.section className="technical-expertise" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h2>Technical Expertise</h2>
          <p>Categorized technology groups</p>
        </div>

        <div className="tech-groups">
          <div className="tech-group">
            <h3>Frontend</h3>
            <div className="tech-items">
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>React</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>JavaScript</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>HTML/CSS</span>
            </div>
          </div>

          <div className="tech-group">
            <h3>Backend</h3>
            <div className="tech-items">
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Node.js</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Express.js</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Python</span>
            </div>
          </div>

          <div className="tech-group">
            <h3>DevOps & Tools</h3>
            <div className="tech-items">
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Docker</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Git</span>
              <span style={{ background: 'var(--card)', padding: '8px 14px', borderRadius: '20px', border: '1px solid var(--margin)', fontSize: '0.75rem', color: 'var(--muted)', marginRight: '8px', marginBottom: '8px', display: 'inline-block', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', color: 'var(--bg)' }}>Postman</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default TechnicalExpertise