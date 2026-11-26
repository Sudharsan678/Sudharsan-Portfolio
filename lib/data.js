export const stats = [
  ['4+', 'Years Experience'],
  ['+28%', 'Organic Traffic Boost'], ['~43%', 'Dev Effort Cut'],
];

export const experience = [
  {
    role: 'Application Developer', sub: '(Frontend)', date: 'Jun 2023 – Oct 2026',
    company: 'Divum Corporate Services Pvt. Ltd — Bengaluru · SmartBiz by Amazon · BBK Platform · Internal Tools',
    points: [
      'Translated Figma designs into pixel-accurate, responsive React/TypeScript UIs across dashboard, admin panel, and operational workflow surfaces — spanning inventory, catalog, pricing, and order management modules.',
      'Built and maintained a reusable component library with consistent design tokens and documented APIs, reducing UI development effort measurably across cross-functional squads.',
      'Integrated REST and GraphQL (Apollo Client) APIs; implemented real-time inventory update flows, cursor-based pagination, client-side caching, and robust async error-handling patterns.',
      'Architected application state using Redux Toolkit, MobX, Zustand, and Context API — chosen per use-case complexity and team conventions.',
      'Led migration of 6 micro-frontend packages into a unified JSON-driven theming architecture, eliminating duplicated storefront logic and enabling rapid client onboarding.',
      'Optimised frontend performance via route-based code splitting, lazy loading, memoisation, and bundle analysis — improving Time-to-Interactive and Lighthouse scores on critical paths.',
      'Implemented WCAG 2.1-compliant, accessible interfaces using semantic HTML, ARIA attributes, and keyboard-navigation patterns.',
      'Participated in Agile ceremonies and collaborated directly with PMs, backend engineers, and designers in small cross-functional squads.',
    ],
  },
  {
    role: 'Application Developer Intern', date: 'Jul 2022 – May 2023',
    company: 'Divum Corporate Services Pvt. Ltd — Bengaluru',
    points: [
      'Built responsive, mobile-first web pages and reusable React components — handling routing, state, hooks, and REST API integration from early in the internship.',
      'Delivered WooCommerce-based eCommerce storefronts including product catalog, checkout workflows, and Razorpay payment integration; learned WordPress theming and plugin configuration.',
      'Contributed to debugging, feature enhancements, and collaborative code reviews under senior engineer mentorship in an Agile sprint environment.',
    ],
  },
];

export const projects = [
  { year: '2024 – 2026', name: 'SmartBiz by Amazon',
    tech: ['React.js', 'TypeScript', 'GraphQL', 'Apollo Client', 'Redux Toolkit', 'MobX'],
    desc: 'Amazon-backed B2B SaaS operations platform. Built React/TypeScript dashboard and admin panel modules for inventory, pricing, catalog, and order workflows used daily by operations teams at scale. Integrated REST & GraphQL APIs for real-time sync with cursor-based pagination.',
    metrics: [['+28%', 'Organic Traffic'], ['6.2s → 3.7s', 'Search-to-Result']] },
  { year: '2024', name: 'SmartBiz — Micro-Frontend Theming',
    tech: ['Micro-Frontends', 'JSON Schema', 'TypeScript', 'Design Systems'],
    desc: 'Proposed and led migration of 6 independent micro-frontend packages into a unified JSON-driven theming architecture, eliminating duplicated business logic. Designed schema validation standards adopted as a shared convention across teams — reducing onboarding time from 3 weeks to 4 days.',
    metrics: [['~43%', 'Effort Reduced'], ['3wk → 4d', 'Theme Onboarding']] },
  { year: '2023', name: 'BBK — React Performance Overhaul',
    tech: ['React Hooks', 'TypeScript', 'Webpack', 'Jest', 'React Testing Library', 'Lighthouse'],
    desc: 'Refactored 40+ legacy React components into typed, reusable TypeScript modules aligned with modern Hooks patterns. Route-based code splitting, lazy loading, and Lighthouse-driven CLS & FID fixes cut load times dramatically. Introduced automated testing with Jest and React Testing Library.',
    metrics: [] },
  { year: '2023', name: 'Talk and Cheese',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Razorpay'],
    desc: 'Fully responsive WooCommerce eCommerce storefront with custom PHP theme, Razorpay payment gateway integration, MySQL schema management, and frontend performance optimisation.',
    metrics: [['Mobile-First', 'Responsive Design'], ['Razorpay', 'Payment Integration']] },
];

export const skills = [
  ['Core UI', ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SASS']],
  ['Core Backend & Databases', ['Node.js', 'Python', 'MySQL']],
  ['Figma & Design', ['Figma-to-Code', 'Design Systems', 'Component Libraries', 'Pixel-Perfect UI']],
  ['State Management', ['Redux Toolkit', 'MobX', 'Zustand', 'Context API', 'Custom Hooks']],
  ['API & Data', ['REST APIs', 'GraphQL', 'Apollo Client', 'React Query', 'Axios', 'Cursor Pagination']],
  ['Real-Time', ['WebSockets', 'Server-Sent Events (SSE)', 'Real-Time Data Rendering']],
  ['UI Libraries', ['Material UI', 'Tailwind CSS', 'Bootstrap']],
  ['Performance', ['Code Splitting', 'Lazy Loading', 'Memoisation', 'Lighthouse', 'Web Vitals', 'Bundle Optimisation']],
  ['Testing', ['Jest', 'React Testing Library', 'Storybook']],
  ['Build Tools', ['Webpack', 'Vite', 'Babel', 'ESLint']],
  ['Accessibility', ['ARIA', 'Semantic HTML', 'Keyboard Navigation', 'Cross-Browser Design']],
  ['Tools & Process', ['Git / GitHub', 'Jira', 'CI/CD', 'Agile Scrum', 'Code Reviews', 'Technical Documentation']],
  ['CMS & Commerce', ['WordPress', 'WooCommerce', 'PHP']],
];

export const certs = [
  ['🏗️', 'React', 'Hackerrank', '2024'],
  ['🏗️', 'System Design', 'Code 360 · Coding Ninjas', '2026'],
  ['🤖', 'Fundamentals of Artificial Intelligence', 'Code 360 · Coding Ninjas', '2026'],
];
