export const email = 'surajsahumrj@gmail.com';
export const github = 'https://github.com/surajsahumrj';
export const linkedin = 'https://www.linkedin.com/in/surajsahumrj/';
export const resume = '/Suraj_Sahu_Resume.pdf';

export const projects = [
  {
    name: 'Repo Radar',
    slug: 'repo-radar',
    category: 'AI / ML',
    description: 'Describe the code you need in plain English. Repo Radar turns your request into a GitHub search and ranks the results.',
    stack: ['Python', 'FastAPI', 'LangChain'],
    image: '/project-reporadar.webp',
    live: 'https://repo-radar.onrender.com/',
  },
  {
    name: 'SkillMatch',
    slug: 'skillmatch-app',
    category: 'Web apps',
    description: 'A sports network where athletes can meet coaches, find venues to play at and get noticed by recruiters.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: '/project-skillmatch.webp',
    live: 'https://skillmatch-app.vercel.app/',
  },
  {
    name: 'The Shaj Gallery',
    slug: 'the-shaj-gallery',
    category: 'Web apps',
    description: 'An online gallery where artists and photographers can exhibit their work and connect with collectors.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/project-shajgallery.webp',
    live: 'https://theshajgallery.web.app/',
  },
  {
    name: 'Echos of Silence',
    slug: 'echos-of-silence',
    category: 'Web apps',
    description: 'A space to share a thought without putting your name on it. New notes appear in a live feed.',
    stack: ['JavaScript', 'Firebase', 'CSS'],
    image: '/project-echos.webp',
    live: 'https://echosofsilence.web.app/',
  },
  {
    name: 'Emoji URL Game',
    slug: 'emoji-url-game',
    category: 'Experiments',
    description: 'A keyboard arcade game that turns the browser address bar into a moving playfield made of emoji.',
    stack: ['JavaScript', 'Browser APIs'],
    image: '/project-emojigame.webp',
    live: 'https://emoji-url-game.netlify.app/',
  },
] as const;

export type Project = (typeof projects)[number];

export const experience = [
  {
    year: '2026',
    role: 'AI/ML Intern',
    org: 'Edunet Foundation',
    summary: 'Developed machine learning models and worked on deploying them as part of an application.',
  },
  {
    year: '2025 – 2026',
    role: 'AI/ML Intern',
    org: 'Infosys Springboard',
    summary: 'Built SkillGapAI to compare a résumé with a job description and recommend skills to learn.',
  },
  {
    year: '2025',
    role: 'Machine Learning Intern',
    org: 'Suvidha Foundation',
    summary: 'Researched how machine learning and deep learning models process and generate text.',
  },
  {
    year: '2023 – 2024',
    role: 'Campus Ambassador',
    org: 'Rendezvous, IIT Delhi',
    summary: 'Led student outreach and promoted the festival on campus.',
  },
];

export const education = [
  { degree: 'B.S. in Data Science', school: 'IIT Madras', years: '2023 – 2027' },
  { degree: 'B.Voc. in Software Development', school: 'Ramanujan College, University of Delhi', years: '2023 – 2027' },
];

export const skills = [
  ['Languages', 'Python, JavaScript, Java, PHP, HTML, CSS'],
  ['Web development', 'React, Tailwind CSS, Bootstrap, Node.js, FastAPI, jQuery'],
  ['AI & data', 'Machine learning, NLP, LLMs, AI agents, statistical analysis, Tableau'],
  ['Databases & tools', 'MongoDB, MySQL, Firebase, Git, GitHub, n8n'],
  ['Computer science', 'Data structures, algorithms, networking, operating systems'],
];

export const certifications = [
  'Oracle AI Foundations Associate',
  'AI Agents using n8n',
  'Tata – Data Visualisation',
  'Accenture North America – Data Analytics and Visualization',
  'Infosys Python Foundation Certification',
  'Deloitte Australia – Data Analytics Job Simulation',
];
