/**
 * Central portfolio content configuration.
 * Update your personal details, project links, and experience here
 * without touching component JSX.
 */

export const PROFILE = {
  name: 'Swapnil',
  brand: 'swapnil.dev',
  role: 'React & Frontend Developer',
  availability: 'Open to React & Frontend Roles',
  headlinePrefix: 'Building fast, modern',
  headlineAccent: 'React interfaces',
  headlineSuffix: 'with clean architecture.',
  bio: 'Frontend engineer focused on React, modern JavaScript, responsive design systems, and maintainable UI architecture that turns complex ideas into crisp user experiences.',
  location: 'India · Remote Ready',
  email: 'swapnilsahu622@gmail.com',
  githubUrl: 'https://github.com/Swapnil222',
  githubHandle: 'github.com/Swapnil222',
  linkedinUrl: 'https://linkedin.com/in/your-handle',
  linkedinHandle: 'linkedin.com/in/your-handle',
  roadmapLabel: 'Project 01 of 05 · Portfolio Showcase',
}

export const HERO_HIGHLIGHTS = [
  { label: 'Focus', value: 'React 19 + Modern UI' },
  { label: 'Build Goal', value: '5 Showcase Projects' },
  { label: 'Approach', value: 'Clean, Accessible Code' },
]

export const ABOUT_DATA = {
  summary:
    'I enjoy crafting responsive, intuitive web applications in React—balancing visual polish with predictable component state and clean, modular code.',
  story: [
    'My focus is frontend engineering with React: breaking interfaces into reusable components, keeping state easy to reason about, and sweating the small UI details like keyboard focus, responsive spacing, and smooth motion.',
    'This portfolio is Project #1 in my 5-project developer showcase series—built to demonstrate clean React component design, accessible semantics, and production-ready project structure on GitHub.',
  ],
  pillars: [
    {
      title: 'Component Architecture',
      detail: 'Data-driven UI components separated cleanly from content and styling.',
    },
    {
      title: 'Responsive & Accessible',
      detail: 'Mobile-first layouts, keyboard navigation, and reduced-motion support.',
    },
    {
      title: 'Git & Shipping Mindset',
      detail: 'Version-controlled workflows, linting, and fast Vite production builds.',
    },
  ],
  coreTags: ['React 19', 'JavaScript (ES2023)', 'HTML5 & Modern CSS', 'Motion', 'Vite', 'Git & GitHub'],
}

export const TECH_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend & React',
    subtitle: 'UI architecture, state & interactivity',
    items: [
      { name: 'React 19', level: 'Core' },
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'HTML5 / Semantic Markup', level: 'Core' },
      { name: 'CSS3 / Grid & Flexbox', level: 'Core' },
      { name: 'Motion (Animations)', level: 'UI' },
      { name: 'Responsive Design', level: 'UI' },
    ],
  },
  {
    id: 'backend',
    title: 'APIs & Backend Basics',
    subtitle: 'Connecting UIs to real services',
    items: [
      { name: 'Node.js', level: 'Runtime' },
      { name: 'Express.js', level: 'REST' },
      { name: 'RESTful APIs & Fetch', level: 'Data' },
      { name: 'JSON & WebSockets', level: 'Realtime' },
      { name: 'MongoDB Basics', level: 'Database' },
    ],
  },
  {
    id: 'tooling',
    title: 'Tooling & Workflow',
    subtitle: 'Developer experience & delivery',
    items: [
      { name: 'Vite', level: 'Bundler' },
      { name: 'Git & GitHub', level: 'VCS' },
      { name: 'ESLint', level: 'Quality' },
      { name: 'npm', level: 'Packages' },
      { name: 'Docker Basics', level: 'Containers' },
      { name: 'Postman', level: 'API Testing' },
    ],
  },
]

export const PROJECTS = [
  {
    id: 'developer-portfolio',
    slot: '01 / 05',
    category: 'Frontend',
    status: 'Live Build',
    title: 'Developer Portfolio & Case Study Hub',
    tagline: 'Modern dark-mode React 19 portfolio built with modular data-driven sections and zero-bloat CSS.',
    problem:
      'Needed a recruiter-ready personal site that cleanly separates content from UI components while demonstrating real React craft.',
    role: 'Frontend Developer — designed layout system, refactored broken imports, and implemented responsive UI.',
    architecture:
      'Componentized React 19 + Vite architecture backed by a single data module, custom CSS design tokens, and Motion transitions.',
    decisions: [
      'Centralized portfolio data in a typed-friendly config module for rapid updates',
      'Replaced missing utility CSS with a cohesive custom design-token stylesheet',
      'Added interactive project category filters, detail drawer, and accessible landmarks',
    ],
    outcome: 'Clean Vite production bundle, zero ESLint errors, and responsive across mobile and desktop.',
    stack: ['React 19', 'Vite', 'Motion', 'CSS Variables', 'Lucide Icons'],
    repoUrl: 'https://github.com/Swapnil222',
    demoUrl: '#top',
  },
  {
    id: 'rtms-case-study',
    slot: '02 / 05 · Concept',
    category: 'Full Stack',
    status: 'Planned Showcase',
    title: 'RTMS – Real-Time Management Dashboard',
    tagline: 'Live state synchronization interface for multi-user operational updates.',
    problem:
      'Teams needed instant visibility into status changes across devices without manual page refreshes.',
    role: 'Lead Frontend Architect — real-time data layer and optimistic UI state.',
    architecture:
      'Event-driven dashboard pairing WebSocket streams with resilient client state and reconnection handling.',
    decisions: [
      'WebSocket transport over HTTP polling for lower latency updates',
      'Optimistic UI transitions with rollback on failed mutations',
      'Modular card and table primitives for dense telemetry readability',
    ],
    outcome: 'Designed for sub-200ms update perception and clear connection status indicators.',
    stack: ['React', 'WebSockets', 'Node.js', 'Redis Pub/Sub'],
    repoUrl: 'https://github.com/Swapnil222',
    demoUrl: null,
  },
  {
    id: 'stms-case-study',
    slot: '03 / 05 · Concept',
    category: 'Frontend',
    status: 'Planned Showcase',
    title: 'STMS – Smart Task & Workflow Board',
    tagline: 'Priority-driven task planner with keyboard shortcuts and workflow filters.',
    problem:
      'Standard to-do lists hide urgency vs. impact tradeoffs when managing multiple engineering deliverables.',
    role: 'Frontend Engineer — prioritization UI, drag/filter interactions, and state persistence.',
    architecture:
      'Client-first React board with deterministic priority scoring and clean filterable views.',
    decisions: [
      'Computed urgency/impact score badges to surface high-leverage tasks first',
      'Keyboard-friendly quick filtering and clean empty/loading states',
      'Decoupled scoring logic into pure testable functions',
    ],
    outcome: 'Faster daily triage and clear visibility across project milestones.',
    stack: ['React', 'JavaScript', 'CSS Grid', 'LocalStorage / REST'],
    repoUrl: 'https://github.com/Swapnil222',
    demoUrl: null,
  },
]

export const EXPERIENCE = [
  {
    role: 'React & Frontend Developer (Portfolio Track)',
    company: 'Independent Projects · GitHub Showcase',
    period: '2026 — Present',
    summary:
      'Building a 5-project suite of modern React applications focused on clean component architecture, responsive UI craft, and production Git workflows.',
    highlights: [
      'Refactored and stabilized a React 19 + Vite portfolio with clean modular data and zero build errors',
      'Established Git version control, ESLint rules, and semantic accessibility patterns',
    ],
    tags: ['React 19', 'Vite', 'Git', 'CSS Architecture'],
  },
  {
    role: 'Web Development & JavaScript Projects',
    company: 'Self-Directed Engineering Practice',
    period: '2024 — 2025',
    summary:
      'Developed interactive web interfaces, REST API integrations, and component-based UI patterns while sharpening core JavaScript fundamentals.',
    highlights: [
      'Built responsive layouts using modern CSS Grid, Flexbox, and reusable UI primitives',
      'Practiced API consumption, async state handling, and debugging workflows',
    ],
    tags: ['JavaScript', 'HTML/CSS', 'REST APIs', 'Node.js'],
  },
]

export const PRINCIPLES = [
  {
    icon: 'Code2',
    title: 'Readable React Code',
    description:
      'Small, single-purpose components and clear data structures so teammates can understand and extend features quickly.',
  },
  {
    icon: 'Layout',
    title: 'Design-System Thinking',
    description:
      'Consistent spacing, color tokens, and typography scales instead of ad-hoc one-off styles.',
  },
  {
    icon: 'Zap',
    title: 'Perceived Performance',
    description:
      'Lightweight bundles, smooth GPU-friendly transforms, and crisp loading/interaction feedback.',
  },
  {
    icon: 'Accessibility',
    title: 'Accessible by Default',
    description:
      'Semantic HTML landmarks, visible focus rings, color contrast, and prefers-reduced-motion support.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Predictable State',
    description:
      'Separating static config, derived values, and interactive UI state to avoid brittle side effects.',
  },
  {
    icon: 'FolderGit2',
    title: 'Clean Git Hygiene',
    description:
      'Focused commits, proper .gitignore setup, and clear documentation so every repo is showcase-ready.',
  },
]
