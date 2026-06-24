export const projects = [
  {
    id: 1,
    title: 'AI Internship Hunter',
    subtitle: 'Next.js · Supabase · Claude API · Adzuna API',
    description:
      'AI-powered internship discovery platform that automatically aggregates, deduplicates, and ranks real-time opportunities using Claude AI to score matches against user skills and preferences.',
    longDescription:
      'Built an end-to-end AI-powered internship aggregation platform. Integrated the Adzuna API to fetch 100+ real-time internship listings with automated duplicate detection using database constraints. Developed an AI scoring engine powered by the Claude API that evaluates each opportunity against user skills and preferences, generating relevance scores and summaries. Engineered the full backend with Next.js API routes, Supabase for persistence, and REST APIs for automated internship tracking and management workflows.',
    tech: ['Next.js', 'Supabase', 'Claude API', 'Adzuna API', 'REST APIs', 'PostgreSQL'],
    image: '/project_internship.png',
    github: 'https://github.com/sreeram665',
    color: '#00f5ff',
    accent: 'from-cyan-500/20 to-blue-600/20',
    category: 'AI · Full Stack',
    year: '2025',
    flagship: true,
  },
  {
    id: 2,
    title: 'AI Workflow Automation',
    subtitle: 'Node.js · Slack API · Anthropic · Webhooks',
    description:
      'Event-driven AI automation platform that converts natural language Slack messages into structured tasks using Claude AI, with real-time processing pipelines and automated notifications.',
    longDescription:
      'Built a production-grade AI workflow automation platform integrating Slack Event Subscriptions, the Anthropic Claude API, and Supabase. The system listens to Slack workspace messages via webhooks, routes them through an Express.js backend, uses Claude to extract and structure tasks from natural language, persists them to a PostgreSQL database via Supabase, and sends automated confirmation notifications back to Slack. Designed for horizontal scalability with decoupled event-driven architecture.',
    tech: ['Node.js', 'Express.js', 'Anthropic API', 'Slack API', 'Supabase', 'Webhooks'],
    image: '/project_workflow.png',
    github: 'https://github.com/sreeram665',
    color: '#b44fff',
    accent: 'from-violet-500/20 to-pink-600/20',
    category: 'AI · Automation',
    year: '2025',
    flagship: false,
  },
  {
    id: 3,
    title: 'Drone Combat Game',
    subtitle: 'Unreal Engine 5 · C++ · Gameplay Systems',
    description:
      'Led a team developing drone combat mechanics and physics-based gameplay systems in Unreal Engine 5. Optimized performance, coordinated testing, and shipped a playable build.',
    longDescription:
      'As team lead, architected and implemented drone combat mechanics using C++ and Unreal Engine 5 Blueprint systems. Designed the physics-based flight model, weapon systems, and damage calculation pipelines. Led agile sprints, conducted code reviews, and coordinated QA testing to improve frame rate by 30% from initial builds. Delivered a stable playable prototype demonstrating full combat loop including AI drone opponents, collision detection, and score systems.',
    tech: ['Unreal Engine 5', 'C++', 'Blueprints', 'Physics Systems', 'Team Lead'],
    image: '/project_drone.png',
    github: 'https://github.com/sreeram665',
    color: '#ff6b35',
    accent: 'from-orange-500/20 to-red-600/20',
    category: 'Game Development',
    year: '2024',
    flagship: false,
  },
]

export const skills = [
  // Languages
  { name: 'Python', level: 88, category: 'Languages' },
  { name: 'JavaScript', level: 90, category: 'Languages' },
  { name: 'SQL', level: 80, category: 'Languages' },
  // Backend
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'Express.js', level: 83, category: 'Backend' },
  { name: 'REST APIs', level: 92, category: 'Backend' },
  { name: 'JWT Auth', level: 80, category: 'Backend' },
  // AI
  { name: 'OpenAI API', level: 85, category: 'AI' },
  { name: 'Anthropic API', level: 88, category: 'AI' },
  { name: 'Prompt Engineering', level: 86, category: 'AI' },
  { name: 'LLM Integration', level: 84, category: 'AI' },
  // Databases
  { name: 'PostgreSQL', level: 80, category: 'Databases' },
  { name: 'Supabase', level: 85, category: 'Databases' },
  { name: 'MongoDB', level: 75, category: 'Databases' },
  { name: 'MySQL', level: 75, category: 'Databases' },
  // Tools
  { name: 'AWS', level: 68, category: 'Tools' },
  { name: 'Git / GitHub', level: 90, category: 'Tools' },
  { name: 'Postman', level: 88, category: 'Tools' },
  { name: 'Webhooks', level: 82, category: 'Tools' },
  { name: 'Slack API', level: 80, category: 'Tools' },
]

export const stats = [
  { label: 'Projects Shipped', value: 10, suffix: '+' },
  { label: 'APIs Integrated', value: 15, suffix: '+' },
  { label: 'LLM Workflows Built', value: 5, suffix: '+' },
  { label: 'Certifications', value: 2, suffix: '' },
]

export const timeline = [
  {
    year: '2022',
    title: 'Joined VIT Bhopal',
    role: 'B.Tech CSE — Gaming Technology',
    description: 'Started Computer Science Engineering with a specialization in Gaming Technology at VIT Bhopal. Dove into programming fundamentals, data structures, and software design.',
    type: 'education',
  },
  {
    year: '2023',
    title: 'Backend Development & APIs',
    role: 'Self-Driven Learning',
    description: 'Mastered Node.js, Express.js, and REST API design. Built authentication systems with JWT, learned database management with PostgreSQL and MongoDB, and shipped first full-stack applications.',
    type: 'milestone',
  },
  {
    year: '2024',
    title: 'AI Integrations & Automation',
    role: 'Developer & Team Lead',
    description: 'Led the Drone Combat Game project as team lead. Simultaneously explored LLM APIs — OpenAI and Anthropic — and started building AI-powered backend services and automation workflows.',
    type: 'project',
  },
  {
    year: '2024',
    title: 'IBM Certifications',
    role: 'Certified Developer',
    description: 'Earned IBM Generative AI Certification and IBM Full Stack Developer Certification, deepening expertise in AI systems, cloud deployment, and professional software development practices.',
    type: 'certification',
  },
  {
    year: '2025',
    title: 'Advanced AI Workflow Systems',
    role: 'AI Automation Engineer',
    description: 'Built AI Internship Hunter with Claude API + Adzuna integration and the AI Workflow Automation Platform with Slack Event Subscriptions, webhooks, and scalable LLM pipelines.',
    type: 'milestone',
  },
  {
    year: '2026',
    title: 'Graduating from VIT Bhopal',
    role: 'B.Tech CSE — Expected October 2026',
    description: 'Completing B.Tech Computer Science Engineering with a CGPA of 7.45. Actively seeking roles in AI automation engineering and backend development.',
    type: 'education',
  },
]

export const certifications = [
  {
    title: 'IBM Generative AI Certification',
    issuer: 'IBM',
    year: '2024',
    color: '#00f5ff',
    icon: '🤖',
  },
  {
    title: 'IBM Full Stack Developer Certification',
    issuer: 'IBM',
    year: '2024',
    color: '#b44fff',
    icon: '⚡',
  },
]

export const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]
