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
    question: "How do you find a repo without knowing GitHub’s search syntax?",
    notes: [
      ["Parse the request","If you ask for “Python tools with 500+ stars”, a LangChain pipeline extracts the language and star count. A rule-based parser handles requests if the model fails."],
      ["Search and rank","FastAPI queries GitHub with those filters. The ranking gives stars the most weight, then considers recency, completeness, activity, project health and momentum."],
      ["Reuse results","Redis can serve repeated searches from cache. The search still works when the cache is unavailable."],
    ],
    stack: ['Python', 'FastAPI', 'LangChain'],
    image: { src: '/project-reporadar.webp', width: 900, height: 603 },
    live: 'https://repo-radar.onrender.com/',
  },
  {
    name: 'SkillMatch',
    slug: 'skillmatch-app',
    category: 'Web apps',
    description: 'Athletes can find nearby venues on a map, message teammates and connect with coaches and recruiters.',
    question: "How can players find a place to play nearby?",
    notes: [
      ["Find the venue","MongoDB indexes venue coordinates so the server can search by distance. Leaflet plots the results on a map."],
      ["Connect the team","The React app brings player profiles, sports events and coaching opportunities together. Socket.io delivers messages and notifications as they arrive."],
    ],
    stack: ['React', 'Node.js', 'MongoDB'],
    image: { src: '/project-skillmatch.webp', width: 900, height: 508 },
    live: 'https://skillmatch-app.vercel.app/',
  },
  {
    name: 'The Shaj Gallery',
    slug: 'the-shaj-gallery',
    category: 'Web apps',
    description: 'An online gallery where artists and photographers can exhibit their work and connect with collectors.',
    question: "How does a visitor go from discovering an artist to buying a piece?",
    notes: [
      ["Discover the artist","Artist profiles put photographs and paintings in the context of a wider body of work. The gallery also hosts photography contests for new submissions."],
      ["Follow the purchase","Each piece has a product page. Shoppers can add it to their cart and return to their order history to track a purchase."],
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: { src: '/project-shajgallery.webp', width: 900, height: 725 },
    live: 'https://theshajgallery.web.app/',
  },
  {
    name: 'Echos of Silence',
    slug: 'echos-of-silence',
    category: 'Web apps',
    description: 'A space to share a thought without putting your name on it. New notes appear in a live feed.',
    question: "How can writers manage notes without putting their names on the feed?",
    notes: [
      ["Separate authorship from display","Writers sign in to post. The database keeps the account information so people can manage their notes, while the public feed omits their names."],
      ["Update the feed","Firestore stores each note and sends changes to the JavaScript client so a new post can appear without a refresh."],
    ],
    stack: ['JavaScript', 'Firebase', 'CSS'],
    image: { src: '/project-echos.webp', width: 900, height: 594 },
    live: 'https://echosofsilence.web.app/',
  },
  {
    name: 'Emoji URL Game',
    slug: 'emoji-url-game',
    category: 'Experiments',
    description: 'A tiny arcade game that runs in your browser’s address bar. Tap or press the right arrow key to play.',
    question: "Can a browser’s address bar be a game screen?",
    notes: [
      ["Draw with a URL","Each frame is a string of emoji. Updating the part of the URL after the # sign moves the game along without loading a new page."],
      ["Play a round","Press the right arrow key or tap the screen to shoot. Hit the chickens and eggs, avoid the UFO and try to beat your high score."],
    ],
    stack: ['JavaScript', 'Browser APIs'],
    image: { src: '/project-emojigame.webp', width: 900, height: 483 },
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
