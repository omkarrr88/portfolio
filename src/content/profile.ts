import type { BrandId } from './brands'
import type { Achievement, Education, Experience, Leadership, Publication, Service, SkillGroup } from './types'

/** Every fact here is taken from public/resume.tex; keep the two in step. */

export const person = {
  name: 'Omkar Kadam',
  role: 'Full-stack & ML engineer',
  place: 'Navi Mumbai',
  intro:
    'I build products end to end, from the code and the tests to the pipeline, and I train the models that go inside them.',
  email: 'omkarkadam181188@gmail.com',
  github: 'https://github.com/omkarrr88',
  linkedin: 'https://www.linkedin.com/in/omkarrrr',
  resume: '/resume.pdf',
  lookingFor: 'Full-stack, platform and ML engineering roles.',
  /** Said plainly at the top of the site and again at the contact. */
  availability: 'Open to full-time roles, freelance and contract work.',
  /** The reply-time promise at the contact and after the form is sent. */
  replyWithin: '24 hours',
} as const

export const experience: readonly Experience[] = [
  {
    role: 'Full Stack Engineer',
    org: 'Riamona Luxury and Fashion Brands Pvt. Ltd.',
    short: 'Riamona',
    place: 'Navi Mumbai',
    period: 'Jan 2026 – Present',
    points: [
      'TraceCal 360: a multi-tenant SaaS for ISO 9001 instrument calibration, with recalls and out-of-tolerance notices, XLSX registers, AI extraction of calibration certificates, two-factor auth, and tenant isolation through PostgreSQL row-level security.',
      '5Genie CRM: a multi-tenant SaaS for real-estate developers on 12 NestJS microservices, covering inventory, quotations, GST and RERA rules, demand letters over email and WhatsApp, and Razorpay billing.',
      'Buddl: the web app for an AI decision engine whose comparisons cite a source for every value: a component library from the Figma design system, an encrypted API layer, the chat and decision screens, and an admin console.',
      'Write the tests, CI/CD and deployments for what I ship, across staging and production.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'GitHub Actions', 'Railway', 'Google Cloud Run'],
  },
]

export const education: readonly Education[] = [
  {
    title: 'BE, Information Technology',
    school: 'Terna Engineering College, Nerul',
    place: 'Mumbai University',
    period: 'Nov 2022 – June 2026',
  },
  {
    title: 'CBSE 12th, Science',
    school: 'D.A.V. Public School, Airoli',
    place: 'Navi Mumbai',
    period: 'June 2020 – July 2022',
  },
  {
    title: 'CBSE 10th',
    school: 'D.A.V. Public School, Airoli',
    place: 'Navi Mumbai',
    period: 'May 2020',
  },
]

export const skills: readonly SkillGroup[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Java', 'SQL'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'Flask', 'Prisma', 'REST', 'GraphQL', 'WebSockets'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS'] },
  {
    group: 'AI & LLMs',
    items: ['LLM APIs (Gemini, Claude, OpenAI)', 'RAG', 'LangGraph', 'LangChain', 'MCP', 'pgvector', 'Hugging Face Transformers', 'TRL', 'PEFT', 'LoRA and GRPO fine-tuning'],
  },
  { group: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'XGBoost', 'OpenCV', 'MediaPipe', 'Pandas', 'NumPy'] },
  { group: 'Mobile', items: ['Android', 'Jetpack Compose', 'CameraX', 'Room', 'Firebase'] },
  { group: 'Databases', items: ['PostgreSQL (row-level security, PostGIS)', 'Supabase', 'Redis', 'BullMQ', 'MongoDB', 'MySQL'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'GitHub Actions', 'Railway', 'Vercel', 'Google Cloud Run', 'AWS', 'Turborepo'] },
  { group: 'Testing', items: ['Vitest', 'Playwright', 'pytest', 'Sentry'] },
  { group: 'Blockchain', items: ['Solidity', 'Hardhat', 'Web3.py'] },
]

export const achievements: readonly Achievement[] = [
  {
    id: 'meta-pytorch',
    kind: 'hackathon',
    brands: ['meta', 'pytorch'],
    short: 'Meta PyTorch',
    result: '7th',
    field: 'of 31,000+ teams',
    event: 'Meta PyTorch Hackathon',
    organiser: 'Scaler School of Technology',
    place: 'Bengaluru',
    date: 'Apr 2026',
    detail: 'Online round with the PyTorch Training Run Debugger, then the offline finals (top 800) with Chakravyuh.',
    wonWith: [
      { projectId: 'debugger', note: 'Online round' },
      { projectId: 'chakravyuh', note: 'Offline finals, top 800' },
    ],
  },
  {
    id: 'et-ai',
    kind: 'hackathon',
    brands: ['economic-times'],
    short: 'ET AI Hackathon',
    result: 'Top 10',
    field: 'of 15,000+ teams',
    event: 'ET AI Hackathon 2.0',
    organiser: 'The Economic Times',
    place: 'Hyderabad',
    date: 'Aug 2026',
    detail: 'Presented VayuNetra at the Hyderabad finale.',
    href: 'https://economictimes.indiatimes.com/et-ai-hackathon/2nd-edition',
    wonWith: [{ projectId: 'vayunetra', note: 'Presented at the Hyderabad finale' }],
  },
  {
    id: 'paytm',
    kind: 'hackathon',
    brands: ['paytm'],
    short: 'Paytm AI Hackathon',
    result: 'Top 10',
    field: 'of 7,500 teams',
    event: 'Paytm Build for India AI Hackathon, Mumbai',
    eventShort: 'Paytm AI Hackathon',
    organiser: 'Paytm',
    place: 'Mumbai',
    date: 'Oct 2026',
    detail: 'Placed in the top 10 with Chhatri, in the AI-powered financial journeys track.',
    wonWith: [{ projectId: 'chhatri', note: 'AI-powered financial journeys track' }],
  },
  {
    id: 'iqoo',
    kind: 'hackathon',
    brands: ['iqoo'],
    short: 'iQOO Hackathon',
    result: 'Top 7',
    field: 'of 7,000+ teams',
    event: 'iQOO Hackathon 2026, Pune City Battle',
    eventShort: 'iQOO Hackathon 2026',
    organiser: 'iQOO',
    place: 'Pune',
    date: 'Sept 2026',
    detail: 'Placed in the HealthTech track with Fitmon.',
    href: 'https://iqoo.reskilll.com/',
    wonWith: [{ projectId: 'fitmon', note: 'HealthTech track' }],
  },
  {
    id: 'avishkar',
    kind: 'competition',
    aside: 'a finalist place in Mumbai University’s research competition',
    brands: [],
    short: 'Avishkar',
    result: 'Finalist',
    event: 'Avishkar Research Project Competition 2025',
    organiser: 'Mumbai University',
    place: 'Mumbai',
    date: '2025',
    detail: "Reached the finals of Mumbai University's inter-collegiate research competition with the V2V research.",
    wonWith: [{ projectId: 'v2v', note: 'The research behind it' }],
  },
]

export const leadership: readonly Leadership[] = [
  {
    org: 'Computer Society of India, Terna Chapter',
    href: 'https://www.instagram.com/csi_terna',
    peak: 'Vice Chairperson, CSI',
    roles: [
      { title: 'Advisor', period: 'Oct 2025 – Sep 2026' },
      { title: 'Vice Chairperson', period: 'Oct 2024 – Oct 2025' },
      { title: 'Technical Executive', period: 'Nov 2023 – Oct 2024' },
    ],
    detail: 'Rose to Vice Chairperson, leading a 40-member team that ran 10+ AI/ML workshops and seminars.',
  },
  {
    org: 'Training & Placement Cell, Terna',
    href: 'https://www.instagram.com/tnp_terna',
    peak: 'Deputy Secretary, T&P Cell',
    roles: [
      { title: 'Deputy Secretary', period: 'Nov 2024 – Oct 2025' },
      { title: 'Hospitality Committee Member', period: 'Nov 2023 – Nov 2024' },
    ],
    detail: 'Worked with 20+ recruiters and ran mock interviews to get students placement-ready.',
  },
  {
    org: 'Revive Cultural Fest, Terna',
    href: 'https://www.instagram.com/reviveterna',
    peak: 'Hospitality HOD, Revive',
    roles: [
      { title: 'Hospitality HOD', period: '2024–25' },
      { title: 'Senior Member', period: '2023–24' },
      { title: 'Committee Member', period: '2022–23' },
    ],
    detail: 'Ran hospitality for 1,000+ attendees and guest judges with 50+ volunteers.',
  },
]

export const publication: Publication = {
  id: 'paper',
  short: 'V2V paper',
  title:
    'Vehicle-to-Vehicle Communication for Blind Spot Detection and Accident Prevention Using Severity-Gated Collision Risk Indexing',
  role: 'Co-author',
  venue: 'Discover Internet of Things (Springer Nature)',
  status: 'Accepted, in press',
  stage: 'accepted',
  date: '2026',
  projectId: 'v2v',
}

/** What I take on as freelance or contract work, each with the projects that show it. */
export const services: readonly Service[] = [
  {
    title: 'Full-stack web apps',
    detail:
      'Web products from the database up: React or Next.js front ends, Node.js or FastAPI back ends, PostgreSQL, auth, deployed and monitored.',
    proof: ['vayunetra'],
  },
  {
    title: 'AI and ML features',
    detail:
      'LLM agents and RAG over your own data, fine-tuning and evaluating models, and the pipelines that put them inside a product.',
    proof: ['chakravyuh', 'vayunetra', 'debugger'],
  },
  {
    title: 'Android apps',
    detail: 'Native Android in Kotlin and Jetpack Compose, including on-device ML with the camera (CameraX, MediaPipe).',
    proof: ['fitmon'],
  },
  {
    title: 'Backend, APIs and DevOps',
    detail:
      'REST and GraphQL APIs, database schemas, automated tests, and CI/CD with GitHub Actions and Docker on Railway or Vercel. My day-to-day at Riamona.',
    proof: [],
  },
]

/** Logos of the events a project placed at, for the placement line on its sheet. */
export const brandsForProject = (projectId: string): readonly BrandId[] =>
  achievements.filter((a) => a.wonWith.some((w) => w.projectId === projectId)).flatMap((a) => a.brands)
