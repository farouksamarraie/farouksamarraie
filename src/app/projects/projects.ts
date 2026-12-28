export interface Project {
  name: string;
  description: string;
  url?: string; // leave out for private work
  label: string;
  topics: string[];
}

// Add, remove or reorder projects here.
export const projects: Project[] = [
  {
    name: 'rhythmi.ai',
    description: 'A studio for native Arabic sound. Built the website, backend and music tools. Took it from idea to 10,000 monthly visitors, and raised four-week user retention from 18% to 27% by using funnel analysis to redesign onboarding.',
    url: 'https://rhythmi.ai',
    label: 'May 2025 - May 2026',
    topics: ['generative ai', 'python', 'next.js', 'funnel analysis'],
  },
  {
    name: 'AI voice detector',
    description: 'Checks whether a voice recording is AI-generated. I trained a classifier on top of an open-source speech model, using Arabic and English speech. It scored 88% on 2,000 Arabic test clips.',
    label: 'Private code',
    topics: ['ai safety', 'python', 'machine learning', 'arabic speech'],
  },
  {
    name: 'Arabic music model',
    description: 'Fine-tuned the open-source ACE-Step model on Arabic and Middle Eastern recordings. It runs on cloud GPUs with a spending limit and powers the free beta on rhythmi.ai.',
    label: 'Private code',
    topics: ['generative ai', 'python', 'model training', 'cloud gpus'],
  },
  {
    name: 'Makanak',
    description: 'A prototype for finding and booking children\'s activities in Riyadh, in Arabic and English. Covers the market research, product requirements, booking flow and a dashboard for businesses.',
    label: 'Private code',
    topics: ['product requirements', 'market research', 'typescript', 'next.js'],
  },
  {
    name: 'Hypocenter',
    description: 'A live earthquake tracker with an interactive 3D globe. Open any earthquake to see its details and comment on it, or sign up for email alerts by country and magnitude. Built by a team of three.',
    url: 'https://github.com/farouksamarraie/Hypocenter',
    label: 'JavaScript',
    topics: ['react', 'express', 'nodejs', 'postgres'],
  },
];
