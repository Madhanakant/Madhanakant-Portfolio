import { siOpenjdk, siPython, siHtml5, siCss, siJavascript, siSpringboot, siMysql, siGit, siGithub, siIntellijidea } from 'simple-icons'
import { Database, Cable, Server, FileCode2, Webhook, type LucideIcon } from 'lucide-react'

export interface Skill {
  name: string
  note: string
  usedIn?: string[]
  brand?: { path: string }
  icon?: LucideIcon
  learning?: boolean
}

const java = ['Personal Finance Tracker', 'Advanced Java Programming', 'LeetCode Solutions']
const web = ['SkillBridge AI', 'Recommendation System', 'Amazon Clone']
const jdbc = ['Personal Finance Tracker']

export const skills: { category: string; items: Skill[] }[] = [
  { category: 'Programming', items: [
    { name: 'Java', brand: siOpenjdk, note: 'My primary language and the centre of my backend focus.', usedIn: java },
    { name: 'Python', brand: siPython, note: 'A second programming language I work with.', usedIn: ['CivicLens'] },
    { name: 'SQL', icon: Database, note: 'Schemas, constraints, indexes and aggregate queries.', usedIn: jdbc },
  ]},
  { category: 'Frontend', items: [
    { name: 'HTML', brand: siHtml5, note: 'Page structure and forms.', usedIn: web },
    { name: 'CSS', brand: siCss, note: 'Layout and styling.', usedIn: web },
    { name: 'JavaScript', brand: siJavascript, note: 'DOM work, modules, fetch and browser storage.', usedIn: web },
  ]},
  { category: 'Backend', items: [
    { name: 'JDBC', icon: Cable, note: 'Connecting Java to a database with prepared statements.', usedIn: jdbc },
    { name: 'Java Servlets', icon: Server, note: 'Handling HTTP requests and responses in Java.' },
    { name: 'JSP', icon: FileCode2, note: 'Server-rendered pages in Java web applications.' },
    { name: 'REST API concepts', icon: Webhook, note: 'Resources, HTTP methods and status codes.' },
    { name: 'Spring Boot', brand: siSpringboot, learning: true, note: 'Currently learning. Not yet used in a public project.' },
  ]},
  { category: 'Database', items: [
    { name: 'MySQL', brand: siMysql, note: 'Relational storage for Java applications.', usedIn: jdbc },
  ]},
  { category: 'Tools', items: [
    { name: 'Git', brand: siGit, note: 'Version control.' },
    { name: 'GitHub', brand: siGithub, note: 'Where my projects and practice code live.', usedIn: ['All public projects'] },
    { name: 'IntelliJ IDEA', brand: siIntellijidea, note: 'My IDE for Java.' },
  ]},
]
