// Add verified roles newest first. Each record accepts id, company, title, period,
// location, employmentType, logo, responsibilities[], technologies[], contributions[], achievements[].
export const experience = [
  {
    id: 'ramboll', company: 'Ramboll India Private Limited', title: 'Digital Product Engineer / Developer',
    period: 'Mar 2020 – Present', location: 'Gurugram',
    responsibilities: [
      'Build and support enterprise products, from React interfaces and authenticated APIs to SQL databases and Azure deployments.',
      'Develop AI search and question-answering workflows using embeddings, vector search, and retrieval-augmented generation.',
      'Coordinate delivery with product owners, QA, and engineering teams, and mentor developers through reviews and troubleshooting.',
    ],
    technologies: ['React', 'Python', 'Django', 'FastAPI', 'SQL Server', 'Azure OpenAI', 'Azure AI Search'],
  },
  {
    id: 'brsoftech', company: 'BrSoftech Pvt. Ltd.', title: 'Unity Developer',
    period: 'Mar 2019 – Mar 2020', location: 'Jaipur',
    contributions: ['Built multiplayer gameplay features with Photon and integrated an augmented reality application with backend services.'],
    technologies: ['Unity3D', 'C#', 'Photon'],
  },
  {
    id: 'entrance360', company: 'Entrance360 Pvt. Ltd.', title: 'Python Developer',
    period: 'Aug 2018 – Mar 2019', location: 'Gurugram',
    contributions: ['Built a Django content management system for advertising workflows and product content, with MySQL-backed web features.'],
    technologies: ['Python', 'Django', 'MySQL', 'Bootstrap 3'],
  },
  {
    id: 'veative', company: 'Veative Labs', title: 'Unity Programmer',
    period: 'May 2017 – Sep 2018', location: 'Noida',
    achievements: ['Developed and deployed 10+ educational 3D and VR simulations for Google Daydream, Google Cardboard, Pico, and other VR devices.'],
    contributions: ['Worked with subject matter experts to turn educational workflows into interactive VR experiences.'],
    technologies: ['Unity3D', 'VR'],
  },
]
