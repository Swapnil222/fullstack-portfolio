import { motion } from 'motion/react'
import { ArrowRight, Sparkles, Terminal } from 'lucide-react'
import GlowCircle from '../components/ui/GlowCircle'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData'

const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            {PROFILE.headlinePrefix}{' '}
            <span className="gradient-text">{PROFILE.headlineAccent}</span>{' '}
            {PROFILE.headlineSuffix}
          </h1>

          <p className="hero-bio">
            Hi, I&apos;m <strong>{PROFILE.name}</strong> — {PROFILE.bio}
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={17} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon size={17} />
              GitHub Profile
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-metrics" aria-label="Developer highlights">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="metric-item">
                <span className="metric-label">{item.label}</span>
                <span className="metric-value">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
        >
          <GlowCircle size={320} className="hero-glow" />

          <div className="code-card" role="region" aria-label="Developer profile summary">
            <div className="code-card-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
              </div>
              <span className="code-filename">
                <Terminal size={13} />
                developer.config.js
              </span>
              <span className="code-tag">
                <Sparkles size={12} />
                Full Stack
              </span>
            </div>

            <pre className="code-body">
              <code>
                <span className="tok-kw">export const</span>{' '}
                <span className="tok-var">developer</span> = {'{\n'}
                {'  '}name: <span className="tok-str">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                {'  '}role: <span className="tok-str">&quot;{PROFILE.role}&quot;</span>,{'\n'}
                {'  '}stack: [<span className="tok-str">&quot;React&quot;</span>,{' '}
                <span className="tok-str">&quot;Node.js&quot;</span>,{' '}
                <span className="tok-str">&quot;Express&quot;</span>,{' '}
                <span className="tok-str">&quot;MongoDB&quot;</span>],{'\n'}
                {'  '}showcaseProgress: <span className="tok-num">&quot;1 / 5 projects&quot;</span>,{'\n'}
                {'  '}openToWork: <span className="tok-bool">true</span>,{'\n'}
                {'}'}
              </code>
            </pre>

            <div className="code-card-footer">
              <span className="roadmap-pill">{PROFILE.roadmapLabel}</span>
              <span className="location-pill">{PROFILE.location}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
