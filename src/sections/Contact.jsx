import { motion } from 'motion/react'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const Contact = () => {
  return (
    <motion.section className="contact" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h3>Contact</h3>
          <p>Let&apos;s build something amazing together</p>
        </div>

        <div className="contact-info">
          <div className="contact-item">
            <Mail size={24} className="opacity-70" />
            <span>Email: <a href="mailto:hello@seniorportfolio.dev">hello@seniorportfolio.dev</a></span>
          </div>

          <div className="contact-item">
            <Github size={24} className="opacity-70" />
            <span>GitHub: <a href="https://github.com/username" target="_blank" rel="noopener">github.com/username</a></span>
          </div>

          <div className="contact-item">
            <Linkedin size={24} className="opacity-70" />
            <span>LinkedIn: <a href="https://linkedin.com/in/username" target="_blank" rel="noopener">linkedin.com/in/username</a></span>
          </div>

          <div className="contact-item">
            <Twitter size={24} className="opacity-70" />
            <span>Twitter: <a href="https://twitter.com/username" target="_blank" rel="noopener">@username</a></span>
          </div>
        </div>

        <div className="contact-social">
          <a href="https://github.com/username" target="_blank" rel="noopener" style={{ marginRight: '1rem' }}>
            <Github size={20} className="transition-colors hover:fill-[var(--accent)]" />
          </a>
          <a href="https://linkedin.com/in/username" target="_blank" rel="noopener" style={{ marginRight: '1rem' }}>
            <Linkedin size={20} className="transition-colors hover:fill-[var(--accent)]" />
          </a>
          <a href="https://twitter.com/username" target="_blank" rel="noopener">
            <Twitter size={20} className="transition-colors hover:fill-[var(--accent)]" />
          </a>
        </div>
      </div>
    </motion.section>
  )
}

export default Contact