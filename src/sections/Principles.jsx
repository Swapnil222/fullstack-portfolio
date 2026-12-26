import { motion } from 'motion/react'

const Principles = () => {
  return (
    <motion.section className="principles" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h2>Engineering Principles & Capabilities</h2>
          <p>My approach to building maintainable, scalable software</p>
        </div>

        <div className="principles-grid">
          <div className="principle-card">
            <h3>Clean Code</h3>
            <p>
              Readability counts. I write code that others can understand, modify,
              and extend without excessive cognitive load.
            </p>
          </div>

          <div className="principle-card">
            <h3>Test-Driven Development</h3>
            <p>
              I advocate for comprehensive test coverage including unit, integration,
              and end-to-end tests to ensure reliability and enable safe refactoring.
            </p>
          </div>

          <div className="principle-card">
            <h3>Architectural Patterns</h3>
            <p>
              I apply proven patterns - MVC, MVVM, micro-frontends, feature slices -
              depending on project requirements and team structure.
            </p>
          </div>

          <div className="principle-card">
            <h3>Performance First</h3>
            <p>
              I optimize for perceived performance: lazy loading, code splitting,
              efficient rendering, and minimizing bundle sizes.
            </p>
          </div>

          <div className="principle-card">
            <h3>Accessibility</h3>
            <p>
              I build with inclusive design: semantic HTML, ARIA labels, keyboard
              navigation, and sufficient color contrast.
            </p>
          </div>

          <div className="principle-card">
            <h3>Continuous Learning</h3>
            <p>
              The tech evolves constantly. I stay current through reading, side
              projects, conference attendance, and knowledge sharing.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default Principles