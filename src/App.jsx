import motion from 'motion/react'
import { AnimatePresence } from 'motion/react'

import {
  Home,
  Briefcase,
  GraduationCap,
  Cpu,
  LayerGroup,
  Palette,
  Server,
  Database,
  Code,
  BookOpen,
  Rocket,
} from 'lucide-react'

import Navigation from './components/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import TechnicalExpertise from './sections/TechnicalExpertise'
import Projects from './sections/Projects'
import Principles from './sections/Principles'
import Contact from './sections/Contact'

const App = () => {
  return (
    <motion.section
      className="app"
      initial="false"
      animate="true"
      transition={{ duration: 0.5 }}
    >
      <Navigation />

      <Hero />

      <About />

      <Experience />

      <TechnicalExpertise />

      <Projects />

      <Principles />

      <Contact />
    </motion.section>
  )
}

export default App