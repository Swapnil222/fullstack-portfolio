import GlowCircle from '../components/ui/GlowCircle'
import { Code } from 'lucide-react'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <motion.section
      className="hero"
      initial="true"
      animate={true}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <motion.div className="hero-grid" style={{ gap: '60px' }}>
        <motion.div>
          <motion.h1 style={{ fontSize: '4rem' }}>
            Hi, I&apos;m <span style={{ background: 'linear-gradient(135deg, var(--accent), #0088a9)', '-webkit-background-clip': 'text', '-webkit-text-fill-color': 'transparent', backgroundClip: 'text' }}>Name Here</span>
          </motion.h1>
          <motion.p style={{ fontSize: '1.3rem', color: 'var(--muted)', marginBottom: '40px' }}>
            I&apos;m a Senior Software Engineer building scalable digital experiences with 5+ years of professional expertise.
          </motion.p>
          <motion.button
            whileHover={{ y: -2, background: 'var(--accent-hover)', boxShadow: '0 10px 30px rgba(0, 212, 170, 0.3)' }}
            style={{ padding: '15px 35px', background: 'var(--accent)', color: 'var(--bg)', fontWeight: '600', borderRadius: 'var(--radius)', border: 'none', marginLeft: '20px' }}
          >
            View Projects
          </motion.button>
          <motion.button
            whileHover={{ background: 'var(--bg-secondary)' }}
            style={{ padding: '15px 35px', background: 'transparent', color: 'var(--fg)', fontWeight: '600', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
          >
            Download CV
          </motion.button>
        </motion.div>

        <motion.div className="hero-image" style={{ textAlign: 'center' }}>
          <GlowCircle size={200} />
          <Code size={100} className="opacity-70" />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default Hero