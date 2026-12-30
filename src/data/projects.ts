export type Visual = 'ledger' | 'cart' | 'code' | 'search'

export interface Project {
  title: string
  kind: string
  description: string
  tags: string[]
  repo: string
  demo?: string // add only a real, working URL
  image?: string
  visual?: Visual
  lang: 'Java' | 'JavaScript' | 'Python'
  highlights?: string[]
}

const gh = 'https://github.com/Madhanakant/'

/** Written from each repository's README and source (December 2026). */
export const featured: Project[] = [
  {
    title: 'CivicLens',
    lang: 'Python',
    highlights: ['Citizen, officer and admin accounts', 'Priority score that shows how it was worked out', 'Nearby duplicate reports flagged for human review'],
    kind: 'Full-stack web application',
    description:
      'Citizens report public infrastructure problems with a photo and map pin; authorities verify, prioritise, assign and resolve them. Categories are currently suggested by keyword rules (demo mode), not a trained model.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript'],
    repo: gh + 'civiclens',
    demo: 'https://civiclens-taupe.vercel.app/',
    image: '/projects/civiclens.webp',
  },
  {
    title: 'Personal Finance Tracker',
    lang: 'Java',
    highlights: ['Add, view, update and delete transactions', 'Monthly and category-wise reports', 'Input validation before saving'],
    kind: 'Java console application',
    description:
      'Records income and expenses in MySQL, with full create, read, update and delete, a balance dashboard, and monthly and category reports. Layered into DAO, service and model packages, using prepared statements and BigDecimal for money.',
    tags: ['Java 17', 'JDBC', 'MySQL', 'Maven'],
    repo: gh + 'PersonalFinanceTracking',
    visual: 'ledger',
  },
  {
    title: 'SkillBridge AI',
    lang: 'JavaScript',
    highlights: ['Quiz difficulty adapts to each answer', 'Radar chart of current and target skills', 'Admin view with a team heatmap'],
    kind: 'Front-end prototype · SIH 2026 problem 26101',
    description:
      'A competency-gap learning platform: adaptive quizzes score each skill, a rule-based engine ranks gaps by size and weight, and re-assessment confirms progress. Runs entirely in the browser with no AI model or server.',
    tags: ['JavaScript', 'Chart.js', 'localStorage', 'HTML/CSS'],
    repo: gh + 'AI-learning-platform',
    image: '/projects/skillbridge.webp',
  },
  {
    title: 'Recommendation System',
    lang: 'JavaScript',
    highlights: ['Compare and save products', 'Cart with coupon codes', 'Lab for rating floods and missing ratings'],
    kind: 'Browser application (HRS)',
    description:
      'Ranks products by a transparent weighted score against your budget and preferences, with compare, saved items, cart, and a lab that tests cases such as rating floods. Catalogue ratings are simulated sample data.',
    tags: ['JavaScript', 'Weighted scoring', 'DummyJSON API', 'HTML/CSS'],
    repo: gh + 'Recommendation-system',
    image: '/projects/hrs.webp',
  },
  {
    title: 'Amazon Clone',
    lang: 'JavaScript',
    highlights: ['Cart saved in the browser', 'Delivery options and payment summary', 'Jasmine test files'],
    kind: 'Front-end practice build',
    description:
      'A shopping front end for learning JavaScript in depth: ES modules, classes, a persistent cart, delivery options at checkout, data fetched from a practice backend, and Jasmine tests.',
    tags: ['JavaScript', 'ES Modules', 'Fetch API', 'Jasmine'],
    repo: gh + 'Amazon-clone',
    demo: 'https://amazon-clone-xi-weld.vercel.app/',
    visual: 'cart',
  },
]

export const more: Project[] = [
  {
    title: 'Advanced Java Programming',
    lang: 'Java',
    kind: 'Practice repository',
    description:
      'Ongoing Java exercises on constructors, static members, inheritance, abstract classes and arrays, organised by topic and by date.',
    tags: ['Java', 'OOP'],
    repo: gh + 'Advanced-Java-Programming',
    visual: 'code',
  },
  {
    title: 'LeetCode Solutions',
    lang: 'Java',
    kind: 'Practice repository · just started',
    description:
      'A Maven project for problem-solving practice. It currently holds one solution: binary search over a sorted 2D matrix.',
    tags: ['Java', 'Binary search', 'Maven'],
    repo: gh + 'Leetcode-Solutions',
    visual: 'search',
  },
]
