import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, Mail, ArrowUpRight } from 'lucide-react'
import SpotlightCard from '../components/ui/SpotlightCard'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'
import { PROFILE } from '../data/portfolioData'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <motion.section
      id="contact"
      className="section section--alt"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <SpotlightCard className="contact-box-shell">
          <div className="contact-box">
            <div className="contact-intro">
              <span className="section-eyebrow">06 · Contact</span>
              <h2>Let&apos;s Work Together</h2>
              <p className="muted-text">
                Looking for a Full Stack JavaScript &amp; React developer who cares about clean UI,
                solid API integration, and maintainable architecture? Reach out directly or explore
                my code on GitHub.
              </p>

              <div className="contact-actions">
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  className="btn btn-primary"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mail size={17} />
                  Send an Email
                </motion.a>

                <motion.button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Email Copied!' : 'Copy Email'}
                </motion.button>
              </div>
            </div>

            <div className="contact-cards">
              <a href={`mailto:${PROFILE.email}`} className="contact-link-card">
                <span className="icon-badge" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact-link-meta">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{PROFILE.email}</span>
                </div>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
              >
                <span className="icon-badge" aria-hidden="true">
                  <GitHubIcon size={18} />
                </span>
                <div className="contact-link-meta">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">{PROFILE.githubHandle}</span>
                </div>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-card"
                >
                  <span className="icon-badge" aria-hidden="true">
                    <LinkedInIcon size={18} />
                  </span>
                  <div className="contact-link-meta">
                    <span className="contact-label">LinkedIn</span>
                    <span className="contact-value">{PROFILE.linkedinHandle}</span>
                  </div>
                  <ArrowUpRight size={16} className="contact-arrow" />
                </a>
              )}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </motion.section>
  )
}

export default Contact
