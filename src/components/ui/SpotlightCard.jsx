import { motion, useMotionTemplate, useMotionValue } from 'motion/react'

/**
 * Interactive dark card with a GPU-accelerated radial spotlight
 * that tracks the pointer without triggering React re-renders.
 */
const SpotlightCard = ({
  children,
  className = '',
  as = 'div',
  spotlightColor = 'rgba(0, 212, 170, 0.14)',
  ...props
}) => {
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-300)
    mouseY.set(-300)
  }

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`
  const Component = motion[as] || motion.div

  return (
    <Component
      className={`card spotlight-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="spotlight-overlay"
        style={{ background }}
      />
      <div className="spotlight-inner">{children}</div>
    </Component>
  )
}

export default SpotlightCard
