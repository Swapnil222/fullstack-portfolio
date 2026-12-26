import React from 'react'
import { motion } from 'motion/react'

const Navigation = () => {
  return (
    <nav className="navbar" style={{ background: 'rgba(10, 10, 15, 0.8)' }}>
      <div className="nav-container">
        <motion.h3 className="logo" style={{ color: 'var(--accent)' }}>
          Senior Portfolio
        </motion.h3>
        <motion.nav className="nav-links">
          <motion.a
            as="a"
            href="#about"
            whileHover={{ y: -2 }}
            className="nav-link"
          >
            About
          </motion.a>
          <motion.a
            as="a"
            href="#experience"
            whileHover={{ y: -2 }}
            className="nav-link"
          >
            Experience
          </motion.a>
          <motion.a
            as="a"
            href="#projects"
            whileHover={{ y: -2 }}
            className="nav-link"
          >
            Projects
          </motion.a>
          <motion.a
            as="a"
            href="#contact"
            whileHover={{ y: -2 }}
            className="nav-link"
          >
            Contact
          </motion.a>
        </motion.nav>
      </div>
    </nav>
  )
}

export default Navigation