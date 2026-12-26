import Navigation from './components/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import TechnicalExpertise from './sections/TechnicalExpertise'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Principles from './sections/Principles'
import Contact from './sections/Contact'
import { PROFILE } from './data/portfolioData'

const App = () => {
  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <Navigation />

      <main>
        <Hero />
        <About />
        <TechnicalExpertise />
        <Projects />
        <Experience />
        <Principles />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} &middot; Built with React 19 &amp; Vite
          </span>
          <a href="#top" className="footer-top-link">
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
