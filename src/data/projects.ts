export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  url: string
  // set to true if this title was guessed from the URL slug — rename it below
  guessedTitle?: boolean
}

// NOTE: Titles marked guessedTitle:true were inferred from the Streamlit URL slug.
// Just edit the `title` and `description` strings below — no other file needs to change.
export const projects: Project[] = [
  {
    id: 'unsupervised-project',
    title: 'Unsupervised Learning Project',
    description: 'Clustering / pattern-discovery app built with unsupervised ML techniques.',
    tags: ['Python', 'scikit-learn', 'Streamlit'],
    url: 'https://unsupervised-project-ht6h6aklfstswrgvndds39.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'project-2',
    title: 'AI/ML Streamlit App',
    description: 'Deployed machine learning application — add a description here.',
    tags: ['Python', 'Streamlit'],
    url: 'https://jshxupdumynfntue7hytmg.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'project-3',
    title: 'AI/ML Streamlit App',
    description: 'Deployed machine learning application — add a description here.',
    tags: ['Python', 'Streamlit'],
    url: 'https://lfddylblebappomedzcefzr.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'generative-ai-project',
    title: 'Generative AI Project',
    description: 'A generative AI application exploring text/content generation workflows.',
    tags: ['Generative AI', 'Python', 'Streamlit'],
    url: 'https://generative-ai-project-1-3jyq5mdjeknje34pta6zex.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'message-spamming-app',
    title: 'Message Spam Classifier',
    description: 'NLP model that classifies incoming messages as spam or legitimate.',
    tags: ['NLP', 'Classification', 'Streamlit'],
    url: 'https://message-spamming-app-exgjgo7khaekxqbubkhtqz.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'new-nlp-project',
    title: 'NLP Project',
    description: 'Natural language processing application — add a description here.',
    tags: ['NLP', 'Python', 'Streamlit'],
    url: 'https://new-nlp-project-5ji3f6qkd6ittkaau5punq.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'nlp-main-project',
    title: 'NLP Main Project',
    description: 'Natural language processing application — add a description here.',
    tags: ['NLP', 'Python', 'Streamlit'],
    url: 'https://nlp-main-project-3bpyvw8wzqyxserwvfb4s8.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'project-8',
    title: 'AI/ML Streamlit App',
    description: 'Deployed machine learning application — add a description here.',
    tags: ['Python', 'Streamlit'],
    url: 'https://x4irkvdxngk5gbbwjjxnxk.streamlit.app/',
    guessedTitle: true,
  },
  {
    id: 'smart-kids-timetable',
    title: 'Smart Kids Timetable Generator',
    description: 'AI-powered daily routine planner using RandomForest, with MongoDB storage — balances study, health, play and screen time across 10 subjects and 120 days.',
    tags: ['RandomForest', 'MongoDB', 'Streamlit'],
    url: 'https://uig9gmilr2ja32ekekpnwk.streamlit.app/',
  },
]
