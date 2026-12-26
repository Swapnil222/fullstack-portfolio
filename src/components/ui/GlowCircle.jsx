import { motion } from 'motion/react'

const GlowCircle = ({ size = 240, className = '' }) => {
  return (
    <motion.div
      aria-hidden="true"
      className={`glow-circle ${className}`.trim()}
      animate={{
        scale: [1, 1.06, 1],
        opacity: [0.45, 0.7, 0.45],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        width: size,
        height: size,
      }}
    />
  )
}

export default GlowCircle
