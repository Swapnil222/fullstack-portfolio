import { motion } from 'motion/react'

const GlowCircle = ({ size = 100, className = '' }) => {
  return (
    <motion.div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        position: 'relative',
      }}
    />
  )
}

export default GlowCircle