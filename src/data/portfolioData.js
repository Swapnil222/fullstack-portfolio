/**
 * Central portfolio content configuration.
 * Contains only verified professional background details and active builds.
 */

export const PROFILE = {
  name: 'Swapnil Sahu',
  brand: 'swapnilsahu.dev',
  role: 'Full Stack Software Developer',
  availability: 'Open to Full Stack & React Roles',
  headlinePrefix: 'Building reliable, full-stack',
  headlineAccent: 'JavaScript & React',
  headlineSuffix: 'web applications.',
  bio: 'Software Developer with 4+ years of experience building enterprise web interfaces and full-stack JavaScript applications across React.js, Node.js, Express.js, and MongoDB.',
  location: 'India · Remote Ready',
  email: 'swapnilsahu622@gmail.com',
  githubUrl: 'https://github.com/Swapnil222',
  githubHandle: 'github.com/Swapnil222',
  linkedinUrl: '',
  linkedinHandle: '',
  roadmapLabel: 'Project 01 of 05 · Portfolio Showcase',
}

export const HERO_HIGHLIGHTS = [
  { label: 'Experience', value: '4+ Years · Software Dev' },
  { label: 'Primary Stack', value: 'React · Node · MongoDB' },
  { label: 'Enterprise Work', value: 'RTMS & CES @ Unicode' },
]

export const ABOUT_DATA = {
  summary:
    'Software Developer experienced in enterprise CRM and HR-Tech applications, combining reusable React.js UI engineering with full-stack JavaScript development.',
  story: [
    'At Unicode Systems, I contributed as a Software Developer to two enterprise software platforms—RTMS (CRM / Enterprise Business Management) and CES (HR Technology / Recruitment Management)—focusing on interface implementation, reusable components, REST API integration, debugging, testing, and collaboration with backend development.',
    'Alongside my professional experience, I am strengthening my end-to-end backend and system design depth through STMS using Node.js, Express.js, MongoDB Atlas, and a clean Routes → Controllers → Services → Data Layer architecture.',
  ],
  pillars: [
    {
      title: 'Enterprise Interface Engineering',
      detail: 'Reusable React.js components, Material UI workflows, and maintainable frontend structure.',
    },
    {
      title: 'Full-Stack & API Integration',
      detail: 'REST API integration, Node.js & Express.js application logic, and MongoDB data handling.',
    },
    {
      title: 'Engineering Discipline',
      detail: 'Root-cause debugging, cross-device testing, Postman API verification, Git/GitLab, and Jira.',
    },
  ],
  coreTags: [
    'JavaScript (ES6+)',
    'React.js',
    'Material UI',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'GitLab & Postman',
  ],
}

export const TECH_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Enterprise interfaces & reusable UI systems',
    items: [
      { name: 'React.js', level: 'Production' },
      { name: 'JavaScript (ES6+)', level: 'Primary' },
      { name: 'HTML5 & CSS3', level: 'Production' },
      { name: 'Material UI', level: 'UI System' },
      { name: 'Bootstrap & Redux', level: 'Frontend' },
      { name: 'Responsive Design', level: 'Cross-Device' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    subtitle: 'APIs, application logic & data persistence',
    items: [
      { name: 'Node.js', level: 'Runtime' },
      { name: 'Express.js', level: 'REST APIs' },
      { name: 'REST API Integration', level: 'Integration' },
      { name: 'MongoDB & MongoDB Atlas', level: 'Database' },
      { name: 'Mongoose', level: 'ODM' },
      { name: 'Routes → Controllers → Services', level: 'Architecture' },
    ],
  },
  {
    id: 'tooling',
    title: 'Tools & Collaboration',
    subtitle: 'Version control, testing & delivery',
    items: [
      { name: 'Git, GitLab & GitHub', level: 'VCS' },
      { name: 'Postman', level: 'API Testing' },
      { name: 'Jira', level: 'Agile Delivery' },
      { name: 'VS Code & NPM', level: 'Environment' },
      { name: 'Vite & ESLint', level: 'Build & Lint' },
    ],
  },
]

export const ENTERPRISE_CASE_STUDIES = [
  {
    id: 'rtms-enterprise',
    code: 'CASE STUDY 01',
    acronym: 'RTMS',
    title: 'RTMS – Real-Time Management System',
    company: 'Unicode Systems',
    domain: 'CRM / Enterprise Business Management',
    role: 'Software Developer',
    accent: 'cyan',
    icon: 'Building2',
    businessOverview:
      'An enterprise-oriented business management solution built to provide centralized governance over business information, day-to-day operational activities, and organizational workflows inside a unified application.',
    businessObjectives: [
      'Centralize fragmented business information and operational records into one cohesive enterprise interface.',
      'Improve organizational visibility through real-time business data access and structured activity management.',
      'Support consistent enterprise workflows while maintaining application stability and responsiveness across devices.',
    ],
    functionalAreas: [
      'Business information management',
      'Centralized operational management',
      'Real-time data visibility',
      'Business workflow management',
      'Enterprise application functionality',
    ],
    contributions: [
      'Developed and maintained dynamic enterprise interfaces using React.js, JavaScript, HTML5, and CSS3.',
      'Built reusable UI components to keep operational views consistent and maintainable.',
      'Integrated REST APIs and collaborated with backend engineering to support reliable data flow.',
      'Performed debugging, cross-device responsive verification, and ongoing application maintenance.',
    ],
    stack: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'REST API Integration',
      'Git & GitLab',
      'Postman',
      'Jira',
    ],
    verificationNote:
      'Verified professional scope; project-specific modules and backend service boundaries kept strictly to confirmed details.',
  },
  {
    id: 'ces-enterprise',
    code: 'CASE STUDY 02',
    acronym: 'CES',
    title: 'CES – Candidate Evaluation System',
    company: 'Unicode Systems',
    domain: 'HR Technology / Recruitment Management',
    role: 'Software Developer',
    accent: 'sky',
    icon: 'Users',
    businessOverview:
      'A recruitment-oriented software solution designed to streamline candidate management and structured evaluation workflows, helping HR and hiring teams organize candidate data and manage selection activities.',
    businessObjectives: [
      'Organize candidate profiles and recruitment data in a structured, easy-to-navigate web application.',
      'Support consistent candidate evaluation workflows across recruitment and selection stages.',
      'Ensure smooth frontend-to-backend data flow for updating and retrieving evaluation records.',
    ],
    functionalAreas: [
      'Candidate information management',
      'Candidate evaluation workflows',
      'Recruitment process management',
      'Structured candidate assessment',
      'HR-related application functionality',
    ],
    contributions: [
      'Implemented application interfaces using React.js, JavaScript, HTML5, CSS3, and Material UI.',
      'Created reusable functional components to support structured candidate data management and updates.',
      'Collaborated with backend developers on REST API integration and seamless data interoperability.',
      'Handled UI debugging, testing, and iterative improvements across recruitment workflows.',
    ],
    stack: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Material UI',
      'REST API Integration',
      'Git & GitLab',
      'Postman',
      'Jira',
    ],
    verificationNote:
      'Verified professional scope; exact evaluation scoring rules, user roles, and backend modules pending further confirmation.',
  },
]

export const PROJECTS = [
  {
    id: 'developer-portfolio',
    slot: '01 / 05',
    category: 'Frontend',
    status: 'Live Build',
    title: 'Personal Developer Portfolio',
    tagline:
      'Modern dark-mode React 19 portfolio built with modular data configuration, interactive architecture diagrams, and spotlight motion.',
    problem:
      'Needed a senior-grade, recruiter-ready portfolio separating verified data from UI components with clean tests and build hygiene.',
    role: 'Full Stack Developer — refactored architecture, built the responsive CSS token system, spotlight cards, and unit tests.',
    architecture:
      'Componentized React 19 + Vite setup backed by a single verified data module, Motion animations, and Node built-in validation tests.',
    decisions: [
      'Centralized all portfolio content in portfolioData.js for clean separation of data and presentation',
      'Built an interactive 4-layer Full-Stack Architecture visualizer and cursor-tracking SpotlightCard primitives',
      'Added Node built-in integrity tests, ESLint rules, and accessible reduced-motion support',
    ],
    outcome:
      'Clean Vite production build, zero ESLint errors, 6/6 data-integrity tests, and verified desktop/mobile layouts.',
    stack: ['React 19', 'JavaScript', 'Vite', 'Motion', 'CSS3'],
    repoUrl: 'https://github.com/Swapnil222/fullstack-portfolio',
    demoUrl: '#top',
  },
  {
    id: 'stms-project',
    slot: '02 / 05 · Building',
    category: 'Full Stack',
    status: 'Learning Build',
    title: 'STMS – Smart Task Management System',
    tagline:
      'Full-stack task management application focused on layered Node.js backend architecture and clean separation of concerns.',
    problem:
      'Build a maintainable full-stack task system demonstrating proper API design, validation, database modeling, and error handling.',
    role: 'Full Stack Developer — designing the React client, Express REST APIs, and MongoDB Atlas data layer.',
    architecture:
      'React frontend paired with a Node.js & Express.js backend structured as Routes → Controllers → Services → Data Layer on MongoDB Atlas.',
    decisions: [
      'Separating HTTP routing, controller request handling, business logic services, and Mongoose models',
      'Testing REST endpoints, input validation, and error handling workflows systematically in Postman',
      'Managing source control and branching across Git, GitHub, and GitLab',
    ],
    outcome:
      'Active full-stack engineering project strengthening backend architecture and system design.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
    repoUrl: null,
    demoUrl: null,
  },
]

export const EXPERIENCE = [
  {
    role: 'Software Developer',
    company: 'Unicode Systems',
    period: 'March 2023 — June 2025',
    summary:
      'Contributed to two enterprise software platforms—RTMS (CRM / Enterprise Business Management) and CES (HR Technology / Recruitment Management)—delivering frontend interfaces, reusable components, and API-integrated application workflows.',
    highlights: [
      'Built dynamic interfaces and reusable functional components using React.js, JavaScript, HTML5, CSS3, and Material UI',
      'Collaborated with backend teams on REST API integration, debugging, testing, and application maintenance',
      'Worked within structured Agile delivery workflows using Git, GitLab, Postman, and Jira',
    ],
    tags: [
      'React.js',
      'JavaScript',
      'Material UI',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'GitLab',
      'Postman',
      'Jira',
    ],
  },
  {
    role: 'Full Stack Engineering & Architecture Practice',
    company: 'Independent Projects (Portfolio & STMS Track)',
    period: 'Ongoing',
    summary:
      'Building a 5-project full-stack showcase focused on layered Node.js backend architecture, system design fundamentals, and disciplined AI-assisted engineering workflows.',
    highlights: [
      'Designing STMS with a clean Routes → Controllers → Services → Data Layer backend on MongoDB Atlas & Mongoose',
      'Shipped this React 19 + Vite portfolio to GitHub with ESLint checks, unit tests, and responsive UI verification',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'Git & GitHub'],
  },
]

export const PRINCIPLES = [
  {
    icon: 'Code2',
    title: 'Maintainable Architecture',
    description:
      'Clear separation of concerns—from modular React components on the frontend to layered Routes, Controllers, and Services on the backend.',
  },
  {
    icon: 'Layout',
    title: 'Enterprise UI Craft',
    description:
      'Reusable component systems, consistent spacing tokens, and responsive interfaces built with semantic HTML5 and modern CSS3.',
  },
  {
    icon: 'Zap',
    title: 'Root-Cause Debugging',
    description:
      'Diagnosing build, state, and API integration issues at the source instead of applying fragile workarounds.',
  },
  {
    icon: 'Accessibility',
    title: 'Accessible by Default',
    description:
      'Semantic HTML landmarks, visible keyboard focus indicators, readable contrast, and reduced-motion support.',
  },
  {
    icon: 'ShieldCheck',
    title: 'API & Data Reliability',
    description:
      'Validating inputs, handling errors cleanly, testing endpoints in Postman, and keeping credentials out of repositories.',
  },
  {
    icon: 'FolderGit2',
    title: 'Disciplined Git Workflow',
    description:
      'Meaningful commits, proper .gitignore hygiene, linting, and clear documentation so every repository is team-ready.',
  },
]
