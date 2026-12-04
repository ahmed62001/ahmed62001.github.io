export const PROFILE = {
  name: 'Ahmed Mohamed',
  fullName: 'Ahmed Mohamed Sayed',
  monogram: 'AM',
  headline: 'Building dependable software & calm operational systems.',
  roleLine: 'Software Engineer · Data Analyst · Technical Operations',
  location: 'Cairo, Egypt',
  neighborhood: 'Ain Shams, Cairo, Egypt',
  phone: '+20 115 467 9837',
  email: '96ahmedmohamed96@gmail.com',
  githubUsername: 'ahmed62001',
  githubUrl: 'https://github.com/ahmed62001',
  linkedinUrl: 'https://www.linkedin.com/in/ahmed-mohamed-347211166/',
  cvPath: '/Ahmed_Mohamed_CV.pdf',
  avatarUrl: 'https://avatars.githubusercontent.com/u/76867725?v=4',
  availability: 'Available for remote & on-site roles · Day or night shifts',
  summaryLead:
    'I bridge 4+ years of front-line accounting, client & supplier support, and workstation administration with practical software engineering across web, mobile, and Python data analysis.',
  summaryPoints: [
    'Processed 5–15 sales and purchase invoices daily while supporting 15+ clients and 5+ suppliers at Al-Jallad Electrical Equipment Trading.',
    'Built open-source diagnostic, quantitative, and mobile software including VitalsScout (WCAG & Lighthouse CLI), BacktestLab (FastAPI + React), and AlGallad (Kotlin + Firebase).',
    'Set up and configured new branch workstations, trained colleagues on inventory software, and automated multi-variable Excel invoice workflows.',
  ],
  stats: [
    { label: 'Ops & Accounting', value: '4+ Years' },
    { label: 'Public Repos', value: '12', key: 'publicRepos' },
    { label: 'Bilingual UI', value: 'EN / AR' },
    { label: 'Udacity & FWD', value: '5 Certs' },
  ],
};

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack & CLI',
  'Mobile',
  'Frontend',
  'Data & Ops',
];

export const PROJECTS = [
  {
    id: 'vitalsscout',
    repoName: 'vitalsscout',
    title: 'VitalsScout',
    tagline:
      'Open-source WCAG 2.2 AA, Core Web Vitals, Technical SEO & HTTP Security Headers diagnostic CLI plus interactive storefront.',
    category: 'Full-Stack & CLI',
    featured: true,
    year: '2026',
    stack: ['JavaScript', 'Node.js', 'Lighthouse', 'axe-core', 'WCAG 2.2 AA', 'Technical SEO'],
    githubUrl: 'https://github.com/ahmed62001/vitalsscout',
    liveUrl: 'https://ahmed62001.github.io/vitalsscout/',
    problem:
      'Teams often ship sites with hidden accessibility regressions, slow Largest Contentful Paint, missing canonical/OG metadata, or insecure HTTP headers without a fast local check that requires zero API keys.',
    solution:
      'Built an SSRF-protected Node.js diagnostic CLI combining mobile-emulated Google Lighthouse audits, axe-core WCAG 2.0/2.1/2.2 scanning, DOM & target-size hygiene checks, and security header inspection—paired with an interactive before/after remediation showcase.',
    highlights: [
      'Runs four local browser & protocol diagnostics with zero external API keys required.',
      'Checks WCAG 2.2 target size (2.5.8), form labelling, image dimensions, and JSON-LD blocks.',
      'Includes live before-and-after demo storefront and downloadable real audit reports.',
    ],
  },
  {
    id: 'backtestlab',
    repoName: 'backtestlab',
    title: 'BacktestLab',
    tagline:
      'Bilingual (EN/AR, RTL) spot strategy backtesting and live market charting platform built with React, TypeScript, and FastAPI.',
    category: 'Full-Stack & CLI',
    featured: true,
    year: '2026',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Lightweight Charts'],
    githubUrl: 'https://github.com/ahmed62001/backtestlab',
    liveUrl: null,
    problem:
      'Retail backtesting tools frequently conceal trading fees and slippage behind optimistic numbers, quietly fall back to mock data when providers fail, or require heavy boilerplate just to benchmark a strategy against buy-and-hold.',
    solution:
      'Engineered a transparent spot-only simulation platform with explicit trading costs, conservative stop-loss ordering, interactive TradingView Lightweight Charts (OHLCV + volume), a FRED macro explorer, and a background worker queue for historical runs.',
    highlights: [
      'Full English (LTR) and Arabic (RTL) interface from the ground up.',
      'Strict honesty model: spot-only execution and explicit 503 failure if real market providers are unavailable.',
      'Three-step strategy & risk builder wizard with parameter tuning and fee/slippage modeling.',
    ],
  },
  {
    id: 'algallad',
    repoName: 'AlGallad',
    title: 'AlGallad Android Store',
    tagline:
      'Bilingual Arabic RTL / English Android store app built with Kotlin, Jetpack Compose, Material 3, and Firebase.',
    category: 'Mobile',
    featured: true,
    year: '2026',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Auth', 'Cloud Firestore', 'Arabic RTL'],
    githubUrl: 'https://github.com/ahmed62001/AlGallad',
    liveUrl: null,
    problem:
      'Al-Gallad Trading Establishment needed a mobile catalog and ordering channel where customers could browse electrical goods in Arabic or English, place cash-on-delivery orders, and send structured invoices via WhatsApp.',
    solution:
      'Built a production-oriented Android storefront optimized for Firebase’s free Spark tier—storing Base64 WebP thumbnails in Firestore, keeping prices as integer piastres to eliminate floating-point drift, and generating bilingual PDF order invoices.',
    highlights: [
      'Runtime Arabic RTL and English LTR language switching across all screens.',
      'Integer-piastre currency representation and client + Firestore Security Rules gating.',
      'Automated bilingual PDF invoice generation ready to share directly to the seller on WhatsApp.',
    ],
  },
  {
    id: 'weather-app',
    repoName: 'weather-app',
    title: 'SkyCast Weather App',
    tagline:
      'Responsive weather dashboard with live Open-Meteo forecasts, geocoding search, Geolocation API, and persistent favorite cities.',
    category: 'Frontend',
    featured: false,
    year: '2026',
    stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Open-Meteo API', 'Geolocation API', 'localStorage'],
    githubUrl: 'https://github.com/ahmed62001/weather-app',
    liveUrl: 'https://ahmed62001.github.io/weather-app/',
    problem:
      'Many weather widgets require paid API keys or clutter forecasts behind noisy dashboards.',
    solution:
      'Built a clean, zero-key weather application powered by Open-Meteo geocoding and forecast APIs with explicit loading/error states, °C/°F switching, and local persistence for saved cities.',
    highlights: [
      'Displays current temperature, feels-like, humidity, wind, visibility, and a 5-day outlook.',
      'Optional browser Geolocation API integration triggered strictly on user action.',
    ],
  },
  {
    id: 'react-todo-app',
    repoName: 'react-todo-app',
    title: 'TaskFlow — React Todo App',
    tagline:
      'Modular task manager built with React, Vite, and custom hooks supporting priorities, due dates, search, filtering, and themes.',
    category: 'Frontend',
    featured: false,
    year: '2026',
    stack: ['React', 'Vite', 'Custom Hooks', 'CSS3', 'localStorage'],
    githubUrl: 'https://github.com/ahmed62001/react-todo-app',
    liveUrl: 'https://ahmed62001.github.io/react-todo-app/',
    problem:
      'Organizing daily operational tasks requires quick filtering by priority and completion without backend friction.',
    solution:
      'Architected a lightweight React + Vite application centered around a reusable useTodos custom hook for state persistence, live title search, inline editing, and light/dark theme switching.',
    highlights: [
      'Zero external UI dependencies with clean component boundaries.',
      'Supports priority labels, due dates, and All / Active / Completed filters.',
    ],
  },
  {
    id: 'customer-service-landing',
    repoName: 'Customer-Service-landing-page',
    title: 'Customer Service Landing Page',
    tagline:
      'Responsive, business-focused customer support landing page featuring a built-in multilingual language switcher.',
    category: 'Frontend',
    featured: false,
    year: '2025',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Language Switcher'],
    githubUrl: 'https://github.com/ahmed62001/Customer-Service-landing-page',
    liveUrl: 'https://ahmed62001.github.io/Customer-Service-landing-page/',
    problem:
      'Support-oriented service pages need clear hierarchy, accessible CTAs, and immediate language switching for bilingual audiences.',
    solution:
      'Designed and deployed a mobile-first landing page with clean semantic HTML, structured service sections, and interactive client-side language switching.',
    highlights: [
      'Live GitHub Pages deployment with mobile-first responsive layout.',
      'Built directly around real customer-service communication workflows.',
    ],
  },
  {
    id: 'todo-app',
    repoName: 'todo-app',
    title: 'Daily Tasks — Vanilla JS Todo App',
    tagline:
      'Clean to-do list web application with localStorage persistence and browser Notification API reminders.',
    category: 'Frontend',
    featured: false,
    year: '2025',
    stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'localStorage', 'Notification API'],
    githubUrl: 'https://github.com/ahmed62001/todo-app',
    liveUrl: 'https://ahmed62001.github.io/todo-app/',
    problem:
      'Users need a distraction-free daily task list with built-in reminders that works offline without an account.',
    solution:
      'Built a lightweight vanilla JavaScript task manager featuring persistent localStorage state, completion tracking, and browser notifications for scheduled reminders.',
    highlights: [
      'Persists tasks locally with zero backend dependencies.',
      'Integrates browser Notification API for task reminders.',
    ],
  },
  {
    id: 'landing-page-for-veyer-co',
    repoName: 'landing-page-for-veyer-co',
    title: 'Veyer Co. Landing Page',
    tagline:
      'Clean corporate landing page featuring custom branding assets and interactive image presentation.',
    category: 'Frontend',
    featured: false,
    year: '2022',
    stack: ['HTML5', 'CSS3', 'Responsive Layout'],
    githubUrl: 'https://github.com/ahmed62001/landing-page-for-veyer-co',
    liveUrl: 'https://ahmed62001.github.io/landing-page-for-veyer-co/',
    problem:
      'Delivering a focused single-page corporate showcase with interactive visual callouts and fast static load times.',
    solution:
      'Implemented a semantic HTML5/CSS3 corporate landing page with custom brand graphics and clickable media sections.',
    highlights: [
      'Fast zero-framework static deployment on GitHub Pages.',
      'Clean visual hierarchy tailored to brand presentation.',
    ],
  },
  {
    id: 'order-summary-component',
    repoName: 'order-summary-component',
    title: 'Order Summary Card Component',
    tagline:
      'Pixel-accurate responsive checkout order summary UI card component built with semantic HTML and CSS.',
    category: 'Frontend',
    featured: false,
    year: '2022',
    stack: ['HTML5', 'CSS3', 'UI Component'],
    githubUrl: 'https://github.com/ahmed62001/order-summary-component',
    liveUrl: 'https://ahmed62001.github.io/order-summary-component/',
    problem:
      'Checkout summary cards require crisp spacing, clear pricing hierarchy, and accessible hover/focus states across viewports.',
    solution:
      'Crafted a standalone responsive order summary UI component with balanced card elevation, plan breakdown, and interactive action states.',
    highlights: [
      'Responsive card component layout tested across mobile and desktop widths.',
      'Pure HTML5 and CSS3 with clean spacing and visual contrast.',
    ],
  },
  {
    id: 'landing-page-project',
    repoName: 'landing-page-project',
    title: 'Interactive DOM Landing Page',
    tagline:
      'Dynamic multi-section landing page with DOM-generated navigation, scroll-spy active states, and smooth scrolling.',
    category: 'Frontend',
    featured: false,
    year: '2021',
    stack: ['HTML5', 'CSS3', 'JavaScript DOM', 'Udacity FWD'],
    githubUrl: 'https://github.com/ahmed62001/landing-page-project',
    liveUrl: 'https://ahmed62001.github.io/landing-page-project/',
    problem:
      'Multi-section landing pages need dynamically built navigation and active-viewport feedback without relying on external libraries.',
    solution:
      'Built an interactive landing page for the Udacity/FWD Web Development track that populates navigation items dynamically from DOM sections and highlights the active section on scroll.',
    highlights: [
      'Pure JavaScript DOM manipulation with dynamic navbar generation.',
      'Scroll-aware active section highlighting and smooth anchor transitions.',
    ],
  },
  {
    id: 'excel-invoice-calculator',
    repoName: null,
    title: 'Automated Excel Invoice Calculator & Python Data Workflows',
    tagline:
      'Operational accounting automation for invoice discounts/balances alongside Udacity Python (pandas, NumPy) data analysis projects.',
    category: 'Data & Ops',
    featured: false,
    year: '2022–Present',
    stack: ['Microsoft Excel', 'Formulas & Balances', 'Python', 'pandas', 'NumPy', 'BeautifulSoup'],
    githubUrl: 'https://github.com/ahmed62001',
    liveUrl: null,
    problem:
      'Daily processing of 5–15 sales and purchase invoices across 15+ clients and 5+ suppliers left room for manual discount and carry-over balance errors.',
    solution:
      'Designed an automated Excel invoice calculator that computes previous balance, discount percentage, and invoice totals before and after payment—complemented by Python data cleaning and visualization pipelines from Udacity Data Analysis programs.',
    highlights: [
      'Used in daily operations at Al-Jallad Electrical Equipment Trading since Jul 2022.',
      'Eliminated manual arithmetic mistakes across recurring client and supplier statements.',
      'Paired with Python (pandas, NumPy, Requests, BeautifulSoup) analytical workflows.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'engineering',
    title: 'Software & Web Engineering',
    subtitle: 'Web applications, mobile UI & diagnostics',
    iconName: 'Code2',
    skills: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React & Vite',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Kotlin & Jetpack Compose',
      'Firebase & Firestore',
      'Node.js & FastAPI',
      'WCAG 2.2 & Lighthouse',
    ],
  },
  {
    id: 'data',
    title: 'Data Analysis & Automation',
    subtitle: 'Cleaning, reporting & financial accuracy',
    iconName: 'BarChart3',
    skills: [
      'Python',
      'pandas & NumPy',
      'BeautifulSoup & Requests',
      'Data Cleaning & Visualization',
      'Microsoft Excel (Formulas)',
      'Invoice Calculators',
      'Financial & Operational Reporting',
      'Data Entry & Auditing',
    ],
  },
  {
    id: 'support',
    title: 'IT & Technical Support',
    subtitle: 'Hardware readiness & software onboarding',
    iconName: 'Cpu',
    skills: [
      'Workstation Setup & Configuration',
      'Inventory Management Software',
      'Colleague & End-User Training',
      'Troubleshooting & Diagnostics',
      'Microsoft Word & PowerPoint',
      'Fast Adoption of Business Tools',
    ],
  },
  {
    id: 'operations',
    title: 'Client Operations & Communication',
    subtitle: 'High-volume reliability under deadlines',
    iconName: 'Headset',
    skills: [
      'Client & Supplier Communication',
      'Order Taking & Tracking',
      'Account Issue Resolution',
      'Active Listening',
      'Patience Under Pressure',
      'Attention to Detail',
      'Arabic (Native) · English (B1+)',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Industrial Accountant',
    organization: 'Al-Jallad Electrical Equipment Trading',
    period: 'Jul 2022 – Present',
    location: 'Cairo, Egypt',
    bullets: [
      'Processed 5–15 sales and purchase invoices daily, maintaining accurate financial records and data entry.',
      'Managed day-to-day communication with 15+ clients and 5+ suppliers: took orders and resolved account issues and inquiries.',
      'Designed an Excel invoice calculator that automatically computes previous balance, discount percentage, and invoice total before and after payment.',
      'Set up and configured a new computer at the company’s second branch and trained a colleague on the company’s inventory management software.',
      'Met daily deadlines while maintaining accuracy and professionalism.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor's Degree, HVAC Engineering Technology",
    institution: 'Helwan University, Cairo',
    period: 'Oct 2021 – Jun 2026',
    details:
      'Undergraduate engineering technology degree focused on HVAC systems, technical problem-solving, and analytical fundamentals.',
  },
];

export const CERTIFICATIONS = [
  {
    provider: 'Udacity',
    items: [
      'Data Analysis Professional',
      'Advanced Data Analysis',
      'Front End Web Development Professional',
    ],
  },
  {
    provider: 'FWD (Future Work is Digital)',
    items: [
      'Data Analyst Internship Certificate',
      'Web Development Internship Certificate',
    ],
  },
];

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Upper-Intermediate (B1+)' },
];
