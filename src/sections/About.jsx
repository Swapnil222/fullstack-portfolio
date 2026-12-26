import { motion } from 'motion/react'

const About = () => {
  return (
    <motion.section className="about" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <p>
            I&apos;m a Senior Software Engineer with 5+ years of professional experience
            building scalable, maintainable software solutions.
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Engineering Philosophy</h3>
            <p>
              I believe in clean code, thoughtful architecture, and building software
              that stands the test of time. My approach combines pragmatic solutions
              with modern best practices.
            </p>
            <p>
              I&apos;m passionate about solving complex problems, continuous learning,
              and mentoring junior developers. I thrive in collaborative environments
              where creativity meets technical excellence.
            </p>
          </div>

          <div className="about-skills">
            <span style={{ background: 'var(--card)', padding: '12px 20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', transform: 'translateY(-2px)' }}>
              JavaScript
            </span>
            <span style={{ background: 'var(--card)', padding: '12px 20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', transform: 'translateY(-2px)' }}>
              React
            </span>
            <span style={{ background: 'var(--card)', padding: '12px 20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', transform: 'translateY(-2px)' }}>
              Node.js
            </span>
            <span style={{ background: 'var(--card)', padding: '12px 20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', transform: 'translateY(-2px)' }}>
              CSS
            </span>
            <span style={{ background: 'var(--card)', padding: '12px 20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem', transition: 'all 0.3s ease' }} onMouseOver={{ borderColor: 'var(--accent)', transform: 'translateY(-2px)' }}>
              Docker
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About