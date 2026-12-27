import { socialLinks } from './socialLinks.js'

export const homeTitle = 'Mayank Kumar | Senior Software Engineer, Python & AI'
export const homeDescription = 'Explore Mayank Kumar’s engineering portfolio: Python and FastAPI backend projects, enterprise AI applications, automation, and technical articles.'
export function profileSchema(url) {
  return {
    '@context': 'https://schema.org', '@type': 'ProfilePage', url,
    mainEntity: {
      '@type': 'Person', name: 'Mayank Kumar', url, jobTitle: 'Senior Software Engineer',
      knowsAbout: ['Python', 'FastAPI', 'Backend development', 'Generative AI'],
      sameAs: [socialLinks.linkedin, socialLinks.github].filter(Boolean),
    },
  }
}
