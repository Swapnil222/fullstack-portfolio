import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Layers, Sparkles, Terminal } from 'lucide-react'
import GlowCircle from '../components/ui/GlowCircle'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData'

const CODE_TABS = [
  { id: 'profile', label: 'developer.js', icon: Terminal },
  { id: 'architecture', label: 'architecture.js', icon: Layers },
]

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
}

const Hero = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 36])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={heroItem} className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </motion.div>

          <motion.h1 variants={heroItem} className="hero-title">
            {PROFILE.headlinePrefix}{' '}
            <span className="gradient-text gradient-text--animated">
              {PROFILE.headlineAccent}
            </span>{' '}
            {PROFILE.headlineSuffix}
          </motion.h1>

          <motion.p variants={heroItem} className="hero-bio">
            Hi, I&apos;m <strong>{PROFILE.name}</strong> — {PROFILE.bio}
          </motion.p>

          <motion.div variants={heroItem} className="hero-cta">
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              View Projects
              <ArrowRight size={17} />
            </motion.a>
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <GitHubIcon size={17} />
              GitHub Profile
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-ghost"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            variants={heroItem}
            className="hero-metrics"
            aria-label="Developer highlights"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="metric-item">
                <span className="metric-label">{item.label}</span>
                <span className="metric-value">{item.value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="hero-glow-wrap" style={{ scale: glowScale }}>
            <GlowCircle size={340} className="hero-glow" />
          </motion.div>

          <motion.div
            className="code-card"
            role="region"
            aria-label="Developer profile summary"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          >
            <div className="code-card-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
              </div>

              <div className="code-tabs" role="tablist" aria-label="Developer snippet view">
                {CODE_TABS.map((tab) => {
                  const TabIcon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`code-tab ${isActive ? 'code-tab--active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroCodeTabPill"
                          className="code-tab-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="code-tab-label">
                        <TabIcon size={12} />
                        <span>{tab.label}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <span className="code-tag">
                <Sparkles size={12} />
                Full Stack
              </span>
            </div>

            <div className="code-body-wrap">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeTab}
                  className="code-body"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {activeTab === 'profile' ? (
                    <code>
                      <span className="tok-kw">export const</span>{' '}
                      <span className="tok-var">developer</span> = {'{\n'}
                      {'  '}name: <span className="tok-str">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                      {'  '}role: <span className="tok-str">&quot;{PROFILE.role}&quot;</span>,{'\n'}
                      {'  '}stack: [<span className="tok-str">&quot;React&quot;</span>,{' '}
                      <span className="tok-str">&quot;Node.js&quot;</span>,{' '}
                      <span className="tok-str">&quot;Express&quot;</span>,{' '}
                      <span className="tok-str">&quot;MongoDB&quot;</span>],{'\n'}
                      {'  '}showcaseProgress:{' '}
                      <span className="tok-num">&quot;1 / 5 projects&quot;</span>,{'\n'}
                      {'  '}openToWork: <span className="tok-bool">true</span>,{'\n'}
                      {'}'}
                    </code>
                  ) : (
                    <code>
                      <span className="tok-kw">export const</span>{' '}
                      <span className="tok-var">architecture</span> = {'{\n'}
                      {'  '}frontend:{' '}
                      <span className="tok-str">&quot;React.js · Redux · Material UI&quot;</span>,
                      {'\n'}
                      {'  '}backendFlow:{' '}
                      <span className="tok-str">
                        &quot;Routes -&gt; Controllers -&gt; Services&quot;
                      </span>
                      ,{'\n'}
                      {'  '}dataLayer:{' '}
                      <span className="tok-str">&quot;MongoDB Atlas · Mongoose&quot;</span>,{'\n'}
                      {'  '}workflow: [<span className="tok-str">&quot;Git&quot;</span>,{' '}
                      <span className="tok-str">&quot;Postman&quot;</span>,{' '}
                      <span className="tok-str">&quot;Jira&quot;</span>],{'\n'}
                      {'}'}
                    </code>
                  )}
                </motion.pre>
              </AnimatePresence>
            </div>

            <div className="code-card-footer">
              <span className="roadmap-pill">{PROFILE.roadmapLabel}</span>
              <span className="location-pill">{PROFILE.location}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
