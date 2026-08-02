export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  fileUrl: string
}

export const certificates: Certificate[] = [
  {
    id: 'infolabz-internship',
    title: 'Summer Internship — Data Analytics & Machine Learning',
    issuer: 'InfoLabz IT Services Pvt. Ltd.',
    date: 'Jul 2026',
    fileUrl: `${import.meta.env.BASE_URL}certs/infolabz-internship.pdf`,
  },
  {
    id: 'red-white-datascience',
    title: 'Data Science & AI/ML Course',
    issuer: 'Red & White Skill Education',
    date: 'May 2026',
    fileUrl: `${import.meta.env.BASE_URL}certs/red-white-datascience.pdf`,
  },
  {
    id: 'tata-genai',
    title: 'GenAI Powered Data Analytics — Job Simulation',
    issuer: 'TATA · Forage',
    date: 'Jun 2026',
    fileUrl: `${import.meta.env.BASE_URL}certs/tata-genai-data-analytics.pdf`,
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics — Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Jun 2026',
    fileUrl: `${import.meta.env.BASE_URL}certs/deloitte-data-analytics.pdf`,
  },
]

export const achievements: { title: string; note: string }[] = [
  {
    title: '3rd Prize — All Gujarat Science Fair',
    note: 'State-level recognition for scientific/engineering project work.',
  },
]
