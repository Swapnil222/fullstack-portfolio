import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Database, Globe, Layers, Server } from 'lucide-react'

const ARCHITECTURE_LAYERS = [
  {
    id: 'client',
    step: '01',
    title: 'React Client UI',
    subtitle: 'Presentation & State',
    icon: Globe,
    tech: ['React.js', 'Redux', 'Material UI', 'Bootstrap'],
    summary:
      'Modular functional components, predictable state management, responsive cross-device layouts, and clean API service wrappers.',
    pattern: 'Component Composition · Optimistic UI States · Accessible Forms',
  },
  {
    id: 'routes',
    step: '02',
    title: 'Routes & Middleware',
    subtitle: 'HTTP Boundary',
    icon: Layers,
    tech: ['Express.js', 'REST Endpoints', 'Validation', 'Error Middleware'],
    summary:
      'Thin routing layer focused on URI mapping, request validation, auth guards, and centralized error forwarding.',
    pattern: 'REST Conventions · Input Sanitization · Centralized Error Handler',
  },
  {
    id: 'services',
    step: '03',
    title: 'Controllers & Services',
    subtitle: 'Application Logic',
    icon: Server,
    tech: ['Node.js', 'Business Rules', 'Service Layer', 'Postman Tested'],
    summary:
      'Controllers parse HTTP context while Services encapsulate reusable domain logic independent of Express request/response objects.',
    pattern: 'Separation of Concerns · Testable Pure Logic · Clean Contracts',
  },
  {
    id: 'data',
    step: '04',
    title: 'Database & ODM',
    subtitle: 'Persistence Layer',
    icon: Database,
    tech: ['MongoDB Atlas', 'Mongoose', 'Schemas', 'Indexes'],
    summary:
      'Schema modeling, query optimization, and structured data access isolated behind the service boundary.',
    pattern: 'Schema Validation · Clean Data Access · Environment-Safe Config',
  },
]

const ArchitectureFlow = () => {
  const [activeId, setActiveId] = useState('client')
  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeId) || ARCHITECTURE_LAYERS[0]

  return (
    <div className="arch-panel card">
      <div className="arch-header">
        <div>
          <span className="arch-badge">Interactive System Architecture</span>
          <h3>Full-Stack Request Lifecycle</h3>
        </div>
        <span className="arch-hint">Select a layer to inspect engineering responsibilities</span>
      </div>

      <div className="arch-pipeline" role="tablist" aria-label="Full stack architecture layers">
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const Icon = layer.icon
          const isActive = layer.id === activeId

          return (
            <div key={layer.id} className="arch-node-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`arch-node ${isActive ? 'arch-node--active' : ''}`}
                onClick={() => setActiveId(layer.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="archActiveGlow"
                    className="arch-node-glow"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="arch-node-content">
                  <span className="arch-node-top">
                    <span className="arch-step">{layer.step}</span>
                    <Icon size={16} />
                  </span>
                  <span className="arch-node-title">{layer.title}</span>
                  <span className="arch-node-sub">{layer.subtitle}</span>
                </span>
              </button>

              {index < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="arch-connector" aria-hidden="true">
                  <span className="arch-connector-line" />
                  <motion.span
                    className="arch-connector-pulse"
                    animate={{ x: [0, 18], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      delay: index * 0.35,
                      ease: 'easeInOut',
                    }}
                  />
                  <ArrowRight size={13} className="arch-connector-arrow" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer.id}
          className="arch-detail"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          <div className="arch-detail-main">
            <div className="arch-detail-title">
              <span className="arch-detail-step">Layer {activeLayer.step}</span>
              <h4>{activeLayer.title}</h4>
            </div>
            <p className="muted-text">{activeLayer.summary}</p>
            <p className="arch-pattern">{activeLayer.pattern}</p>
          </div>

          <div className="arch-detail-tags">
            {activeLayer.tech.map((tag) => (
              <span key={tag} className="stack-tag">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default ArchitectureFlow
