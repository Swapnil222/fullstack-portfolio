/**
 * Central portfolio content configuration.
 * Contains only verified background details and active project work.
 */

export const PROFILE = {
  name: 'Swapnil Sahu',
  brand: 'swapnil.dev',
  role: 'Full Stack Software Developer',
  availability: 'Open to Full Stack & React Roles',
  headlinePrefix: 'Building reliable, full-stack',
  headlineAccent: 'JavaScript & React',
  headlineSuffix: 'web applications.',
  bio: 'Full Stack Software Developer experienced in React.js, JavaScript (ES6+), Node.js, Express.js, and MongoDB—focused on clean UI architecture, API integration, and maintainable systems.',
  location: 'India · Remote Ready',
  email: 'swapnilsahu622@gmail.com',
  githubUrl: 'https://github.com/Swapnil222',
  githubHandle: 'github.com/Swapnil222',
  linkedinUrl: '',
  linkedinHandle: '',
  roadmapLabel: 'Project 01 of 05 · Portfolio Showcase',
}

export const HERO_HIGHLIGHTS = [
  { label: 'Primary Stack', value: 'React · Node · MongoDB' },
  { label: 'Language', value: 'JavaScript (ES6+)' },
  { label: 'Current Focus', value: 'Backend Architecture' },
]

export const ABOUT_DATA = {
  summary:
    'I build responsive React interfaces and full-stack JavaScript applications, combining practical production experience with structured backend architecture.',
  story: [
    'In my professional work, I have built and maintained dynamic React.js interfaces, reusable functional components, and cross-device responsive layouts while collaborating with backend teams on smooth data integration.',
    'Alongside my professional experience, I am actively building full-stack projects with Node.js, Express.js, and MongoDB Atlas—focusing on clean separation of concerns (Routes → Controllers → Services → Data Layer), API design, and Git workflows.',
  ],
  pillars: [
    {
      title: 'Reusable React Architecture',
      detail: 'Modular functional components, clean state flow, and responsive cross-device UIs.',
    },
    {
      title: 'Full-Stack Integration',
      detail: 'REST API design and frontend-backend integration with Node.js, Express.js, and MongoDB.',
    },
    {
      title: 'Engineering Discipline',
      detail: 'Version control with Git/GitHub/GitLab, Postman API testing, and Jira workflows.',
    },
  ],
  coreTags: [
    'JavaScript (ES6+)',
    'React.js',
    'Redux',
    'Node.js',
    'Express.js',
    'MongoDB & Mongoose',
    'Material UI',
    'Git & Postman',
  ],
}

export const TECH_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'UI engineering & state management',
    items: [
      { name: 'React.js', level: 'Production' },
      { name: 'JavaScript (ES6+)', level: 'Primary' },
      { name: 'HTML5 & CSS3', level: 'Production' },
      { name: 'Redux', level: 'State' },
      { name: 'Material UI & Bootstrap', level: 'UI Kits' },
      { name: 'Responsive Design', level: 'Cross-Device' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    subtitle: 'APIs, application logic & data layer',
    items: [
      { name: 'Node.js', level: 'Runtime' },
      { name: 'Express.js', level: 'REST APIs' },
      { name: 'MongoDB & MongoDB Atlas', level: 'Database' },
      { name: 'Mongoose', level: 'ODM' },
      { name: 'Routes → Controllers → Services', level: 'Architecture' },
    ],
  },
  {
    id: 'tooling',
    title: 'Tools & Workflow',
    subtitle: 'Collaboration, testing & version control',
    items: [
      { name: 'Git, GitHub & GitLab', level: 'VCS' },
      { name: 'Postman', level: 'API Testing' },
      { name: 'Jira & Slack', level: 'Team Flow' },
      { name: 'VS Code & NPM', level: 'Environment' },
      { name: 'Vite & ESLint', level: 'Build & Lint' },
    ],
  },
]

export const PROJECTS = [
  {
    id: 'developer-portfolio',
    slot: '01 / 05',
    category: 'Frontend',
    status: 'Live Build',
    title: 'Personal Developer Portfolio',
    tagline: 'Modern dark-mode React portfolio built with modular data configuration and responsive CSS.',
    problem:
      'Needed a clean, recruiter-ready portfolio separating project data from UI components with zero build or runtime defects.',
    role: 'Developer — refactored broken imports, structured modular data, and built the responsive design system.',
    architecture:
      'Componentized React + Vite setup backed by a single verified data module, CSS custom properties, and Motion animations.',
    decisions: [
      'Centralized all portfolio content in portfolioData.js so updates do not require editing JSX',
      'Built a custom responsive CSS token system with accessible landmarks and reduced-motion support',
      'Added interactive project category filtering and expandable architecture details',
    ],
    outcome: 'Clean Vite production build, zero ESLint errors, and responsive layout across desktop and mobile.',
    stack: ['React', 'JavaScript', 'Vite', 'Motion', 'CSS3'],
    repoUrl: 'https://github.com/Swapnil222',
    demoUrl: '#top',
  },
  {
    id: 'rtms-project',
    slot: 'Professional',
    category: 'Frontend',
    status: 'Production Work',
    title: 'RTMS – Real-Time Management System',
    tagline: 'Real-time video networking web platform worked on at Unicode Systems.',
    problem:
      'Deliver a seamless, interactive web experience that stays reliable and consistent across devices.',
    role: 'Software Engineer — developed dynamic React.js pages, maintained software stability, and ran cross-device testing.',
    architecture:
      'Component-based React.js frontend with responsive layout principles and technical team support workflows.',
    decisions: [
      'Built and managed dynamic web pages using JavaScript and React.js',
      'Configured and maintained software modules to support system stability and performance',
      'Performed thorough cross-device testing using responsive design principles',
    ],
    outcome: 'Maintained reliable, responsive UI behavior across devices for the RTMS platform.',
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'ces-project',
    slot: 'Professional',
    category: 'Full Stack',
    status: 'Production Work',
    title: 'CES – Candidate Evaluation System',
    tagline: 'Recruitment and candidate evaluation web application worked on at Unicode Systems.',
    problem:
      'Improve interface aesthetics and functionality while keeping frontend workflows smoothly integrated with backend data.',
    role: 'Software Engineer — implemented new webpages, built reusable functional components, and integrated with backend APIs.',
    architecture:
      'Modular React.js interface with reusable functional components connected to backend services for data management.',
    decisions: [
      'Implemented new webpages using HTML, CSS, JavaScript, and React.js to improve CES usability',
      'Collaborated directly with the backend team for smooth frontend-backend data flow',
      'Created reusable functional components to support efficient database updates and system flexibility',
    ],
    outcome: 'Improved UI functionality, smooth data interoperability, and reusable component structure.',
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'API Integration'],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'stms-project',
    slot: '02 / 05 · Building',
    category: 'Full Stack',
    status: 'Learning Build',
    title: 'STMS – Smart Task Management System',
    tagline: 'Full-stack task management application focused on layered Node.js backend architecture.',
    problem:
      'Build a maintainable full-stack task system with clear separation of concerns, validation, and database modeling.',
    role: 'Full Stack Developer — designing the React client, REST APIs, and MongoDB data layer.',
    architecture:
      'React frontend paired with a Node.js & Express.js backend structured as Routes → Controllers → Services → Data Layer on MongoDB Atlas.',
    decisions: [
      'Separating HTTP routing, controller request handling, business logic services, and Mongoose models',
      'Testing REST endpoints, validation, and error handling workflows systematically in Postman',
      'Managing source control and branching across Git, GitHub, and GitLab',
    ],
    outcome: 'Active full-stack engineering project strengthening backend architecture and system design.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
    repoUrl: 'https://github.com/Swapnil222',
    demoUrl: null,
  },
]

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'Unicode Systems',
    period: 'March 2023 — June 2025',
    summary:
      'Designed, developed, and maintained React.js web interfaces across production client platforms (RTMS and CES), working closely with backend and technical teams.',
    highlights: [
      'Developed dynamic web pages and reusable functional components with React.js, JavaScript, HTML, and CSS',
      'Collaborated with backend engineers for smooth frontend-backend integration and reliable data flow',
      'Conducted cross-device responsive testing and software maintenance to support stability and performance',
    ],
    tags: ['React.js', 'JavaScript', 'Redux', 'Material UI', 'Git', 'Jira', 'Postman'],
  },
  {
    role: 'Full Stack Engineering & Architecture Practice',
    company: 'Independent Projects (STMS & Portfolio Track)',
    period: 'Ongoing',
    summary:
      'Expanding full-stack system design and backend engineering capabilities using Node.js, Express.js, and MongoDB Atlas alongside AI-assisted development workflows.',
    highlights: [
      'Designing STMS with a layered Express backend (Routes → Controllers → Services → Data Layer)',
      'Refactored and stabilized this React portfolio with Git version control and ESLint checks',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'REST APIs'],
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
    title: 'Responsive UI Craft',
    description:
      'Cross-device compatibility, consistent spacing tokens, and clean interactive interfaces built with semantic HTML and modern CSS.',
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
