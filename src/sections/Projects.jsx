import { motion } from 'motion/react'
import { Database, User, Architectural } from 'lucide-react'

const Projects = () => {
  return (
    <motion.section className="projects" initial="true" animate="true">
      <div className="container">
        <div className="section-header">
          <h2>Selected Project Case Studies</h2>
          <p>
            Problem-driven projects focusing on architecture and technical decisions
          </p>
        </div>

        <div className="projects-grid">
          {/* RTMS - Real Time Management System */}
          <article className="project-card">
            <div className="project-image">
              <Database size={40} className="opacity-70" />
            </div>
            <div className="project-content">
              <h3>RTMS – Real Time Management System</h3>
              <div className="project-meta">
                <span>Problem:</span> {[{ text: 'System needed real-time data synchronization across multiple users and devices' }]}
              </div>
              <div className="project-meta">
                <span>My Role:</span> {[{ text: 'Lead Frontend Engineer - architected the real-time data layer' }]}
              </div>
              <div className="project-meta">
                <span>Architecture:</span> {[{ text: 'Scalable microservices with WebSocket-based real-time updates' }]}
              </div>
              <div className="project-meta">
                <span>Technical Decisions:</span> {[
                  'WebSocket over HTTP long-polling for lower latency',
                  'Redis pub/sub for message broadcasting',
                  'TypeScript for type safety across the stack',
                  'GraphQL for flexible data fetching'
                ].map((decision, i) => (
                  <div key={i} style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                    • {decision}
                  </div>
                ))}
              </div>
              <div className="project-meta">
                <span>Outcome:</span> {[{ text: 'Sub-200ms update latency, 99.9% message delivery reliability' }]}
              </div>
            </div>
          </article>

          {/* CES - Candidate Evaluation System */}
          <article className="project-card">
            <div className="project-image">
              <User size={40} className="opacity-70" />
            </div>
            <div className="project-content">
              <h3>CES – Candidate Evaluation System</h3>
              <div className="project-meta">
                <span>Problem:</span> {[{ text: 'Automated candidate screening and evaluation at scale' }]}
              </div>
              <div className="project-meta">
                <span>My Role:</span> {[{ text: 'Full Stack Engineer - designed the evaluation engine' }]}
              </div>
              <div className="project-meta">
                <span>Architecture:</span> {[{ text: 'Modular evaluation pipeline with weighted scoring criteria' }]}
              </div>
              <div className="project-meta">
                <span>Technical Decisions:</span> {[
                  'JavaScript-based evaluation engine with dynamic weight assignment',
                  'Redis for caching evaluation results',
                  'Chart.js for visual scoring dashboards',
                  'JWT authentication for role-based access'
                ].map((decision, i) => (
                  <div key={i} style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                    • {decision}
                  </div>
                ))}
              </div>
              <div className="project-meta">
                <span>Outcome:</span> {[{ text: 'Reduced screening time by 60%, 95% accuracy in candidate ranking' }]}
              </div>
            </div>
          </article>

          {/* STMS - Smart Task Management System */}
          <article className="project-card">
            <div className="project-image">
              <Architectural size={40} className="opacity-70" />
            </div>
            <div className="project-content">
              <h3>STMS – Smart Task Management System</h3>
              <div className="project-meta">
                <span>Problem:</span> {[{ text: 'Task management with intelligent prioritization and workflow automation' }]}
              </div>
              <div className="project-meta">
                <span>My Role:</span> {[{ text: 'Lead Engineer -architected the task prioritization algorithm' }]}
              </div>
              <div className="project-meta">
                <span>Architecture:</span> {[{ text: 'Event-driven architecture with priority-based task queuing' }]}
              </div>
              <div className="project-meta">
                <span>Technical Decisions:</span> {[
                  'Priority queue algorithm based on urgency and impact scores',
                  'Socket.io for real-time task synchronization',
                  'MongoDB for flexible schema evolution',
                  'Docker containerization for consistent deployments'
                ].map((decision, i) => (
                  <div key={i} style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                    • {decision}
                  </div>
                ))}
              </div>
              <div className="project-meta">
                <span>Outcome:</span> {[{ text: '40% reduction in task completion time, 85% user adoption rate' }]}
              </div>
            </div>
          </article>
        </div>
      </div>
    </motion.section>
  )
}

export default Projects