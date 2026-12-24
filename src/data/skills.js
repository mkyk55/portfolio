export const skillCategories = [
  { id: 'languages', name: 'Languages', icon: 'code', names: ['Python', 'JavaScript', 'SQL'] },
  { id: 'backend', name: 'Backend', icon: 'server', names: ['Django', 'FastAPI', 'REST APIs', 'Microservices', 'API Integration'] },
  { id: 'frontend', name: 'Frontend', icon: 'layout', names: ['React.js', 'HTML', 'CSS', 'TypeScript'] },
  { id: 'databases', name: 'Databases', icon: 'database', names: ['PostgreSQL', 'MySQL', 'SQL', 'Vector Databases'] },
  { id: 'ai', name: 'AI & GenAI', icon: 'network', names: ['Generative AI', 'LLM Integration', 'Retrieval-Augmented Generation (RAG)', 'Embeddings', 'AI Agents', 'LangChain', 'LangGraph', 'MCP'] },
  { id: 'cloud', name: 'Cloud & DevOps', icon: 'cloud', names: ['Microsoft Azure', 'Docker', 'CI/CD', 'Git', 'GitHub'] },
  { id: 'engineering', name: 'Engineering', icon: 'workflow', names: ['Object-Oriented Programming', 'Design Patterns', 'SOLID Principles', 'System Design', 'Pytest', 'Unit Testing', 'Integration Testing'] },
]

// Override individual records here rather than assigning proficiency by category.
const overrides = {}
export const skills = skillCategories.flatMap(({ id: category, names, icon }) =>
  names.map(name => {
    const id = `${category}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`
    return { id, name, category, icon, proficiency: '', description: '', visible: true, ...overrides[id] }
  }),
)
