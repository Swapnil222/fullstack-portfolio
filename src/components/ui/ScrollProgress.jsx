import { motion, useScroll, useSpring } from 'motion/react'

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX }} />
}

export default ScrollProgress
