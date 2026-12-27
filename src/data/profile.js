import portrait from '../assets/images/profile.jpg'

export const profile = {
  name: 'Mayank Kumar',
  initials: 'MK',
  role: 'Senior Software Engineer',
  focus: 'Python | Full Stack | GenAI | Cloud Engineering',
  intro: 'Senior Software Engineer with 9+ years of experience building enterprise applications, cloud-native services and AI-powered products. I work across Python, Django, FastAPI, React and Microsoft Azure, from API design to retrieval-augmented generation (RAG).',
  location: 'Delhi, India',
  experience: '9+ years',
  availability: '', // Set a confirmed availability message to show it in the hero.
  portrait,
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
  toolkit: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Docker', 'Azure'],
  interests: ['Generative AI', 'RAG', 'Agentic AI'],
}
