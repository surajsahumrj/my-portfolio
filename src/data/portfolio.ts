export type Project = {
  title: string;
  category: "AI" | "Data" | "Creative" | "Product" | "All";
  status: "Live" | "In progress" | "Research";
  description: string;
  features: string[];
  tech: string[];
  image: string;
  live: string;
  github: string;
};

export const heroStats = [
  { label: "Projects Shipped", value: "15+" },
  { label: "AI/ML Internships", value: "3" },
  { label: "Hackathons / Awards", value: "5+" },
];

export const education = [
  {
    year: "2023 – 2027",
    title: "Bachelor of Science — Data Science",
    org: "Indian Institute of Technology Madras",
    summary:
      "Strong analytical and research-oriented learning. Focus on AI, Data Science, and computational thinking.",
  },
  {
    year: "2023 – 2027",
    title: "B.Voc. — Software Development",
    org: "Delhi University (Ramanujan College)",
    summary:
      "Full-stack development, Software engineering, Database systems, Modern web technologies.",
  },
];

export const experience = [
  {
    year: "2026",
    title: "AI/ML Intern",
    org: "Edunet Foundation",
    summary:
      "Practical AI/ML implementation, problem-solving, and model development.",
  },
  {
    year: "2025–2026",
    title: "AI/ML Intern",
    org: "Infosys Springboard",
    summary:
      "SkillGapAI project: Resume and job-post analysis, AI-driven skill gap evaluation, and intelligent recommendation systems.",
  },
  {
    year: "2025",
    title: "Machine Learning Intern",
    org: "Suvidha Foundation",
    summary:
      "NLP & NLG research projects. Developed AI/ML/DL-based solutions with a focus on research-oriented development.",
  },
  {
    year: "2023–2024",
    title: "Campus Ambassador",
    org: "Rendezvous IIT Delhi",
    summary:
      "Student engagement, branding & outreach, networking, and communication.",
  },
];

export const projects: Project[] = [
  {
    title: "Repo Radar",
    category: "AI",
    status: "Live",
    description:
      "An intelligent GitHub repository search system that converts natural language into optimized search queries and ranks repositories intelligently.",
    features: [
      "AI-powered search optimization",
      "Smart repository ranking",
      "Structured API responses",
    ],
    tech: ["FastAPI", "LangChain", "LLMs", "AI Search"],
    image: "/project-reporadar.png",
    live: "https://repo-radar.onrender.com/",
    github: "https://github.com/surajsahumrj/repo-radar",
  },
  {
    title: "SkillMatch App",
    category: "Product",
    status: "Live",
    description:
      "A modern sports networking platform connecting athletes, coaches, venues, and recruiters.",
    features: [
      "Real-time networking",
      "Venue booking",
      "Recruitment dashboard",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "/project-skillmatch.png",
    live: "https://skillmatch-app.vercel.app/",
    github: "https://github.com/surajsahumrj/skillmatch-app",
  },
  {
    title: "Echos of Silence",
    category: "Creative",
    status: "Live",
    description:
      "A minimalist anonymous platform designed for emotional expression and private thought sharing.",
    features: ["Anonymous posting", "Minimalist UI", "Real-time updates"],
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    image: "/project-echos.png",
    live: "https://echosofsilence.web.app/",
    github: "https://github.com/surajsahumrj/echos-of-silence",
  },
  {
    title: "The Shaj Gallery",
    category: "Creative",
    status: "Live",
    description:
      "A futuristic online art marketplace and photography community platform.",
    features: ["Art portfolios", "Photography galleries", "Community features"],
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/project-shajgallery.png",
    live: "https://theshajgallery.web.app",
    github: "https://github.com/surajsahumrj/the-shaj-gallery",
  },
  {
    title: "Emoji URL Game",
    category: "Product",
    status: "Research",
    description:
      "An experimental, creative URL-bar based emoji game inspired by arcade mechanics.",
    features: ["URL bar manipulation", "Arcade mechanics", "Zero-dependency"],
    tech: ["Vanilla JavaScript", "Browser APIs"],
    image: "/project-emojigame.png",
    live: "https://emoji-url-game.netlify.app/",
    github: "https://github.com/surajsahumrj/emoji-url-game",
  },
];

export const skillGroups = [
  {
    title: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "Artificial Intelligence (AI)",
      "Large Language Models (LLMs)",
      "Natural Language Processing (NLP)",
      "AI Agents",
      "Data Science",
      "Data Analysis",
      "Data Visualization",
      "Statistical Analysis",
      "Computational Intelligence",
    ],
  },
  {
    title: "Programming Languages",
    items: ["Python", "JavaScript", "Java", "PHP", "HTML5", "CSS3", "JSON"],
  },
  {
    title: "Frontend Development",
    items: ["React.js", "Bootstrap", "Tailwind CSS", "jQuery"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "FastAPI", "Firebase"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "Database Management Systems (DBMS)"],
  },
  {
    title: "Data Analytics & Visualization",
    items: ["Tableau", "Statistics", "Mathematics", "Data Visualization"],
  },
  {
    title: "Tools & Technologies",
    items: [
      "Git & GitHub",
      "n8n",
      "Operating Systems",
      "Computer Networking",
      "Blockchain",
    ],
  },
  {
    title: "Core Computer Science",
    items: [
      "Data Structures",
      "Algorithms",
      "Algorithm Design",
      "Software Development",
      "Full-Stack Development",
    ],
  },
  {
    title: "Professional Skills",
    items: [
      "Problem Solving",
      "Leadership",
      "Communication",
      "Project Management",
    ],
  },
];

export const certifications = [
  { label: "AI/ML", value: "Oracle AI Foundations Associate" },
  { label: "AI Automation", value: "AI Agents using n8n" },
  { label: "Data Visualization", value: "Tata – Data Visualisation" },
  {
    label: "Data Analytics",
    value: "Accenture North America – Data Analytics and Visualization",
  },
  { label: "Development", value: "Infosys Python Foundation Certification" },
  {
    label: "Data Analytics",
    value: "Deloitte Australia – Data Analytics Job Simulation",
  },
];

export const achievements = [
  { label: "Photography", value: "1st Prize Lens Of Change" },
  { label: "Open-source Projects", value: "10+" },
  { label: "Tech Community", value: "Active Contributor" },
];

export const resumePoints = [
  "Data Science student at IIT Madras with a strong analytical and research-oriented foundation.",
  "Software Development student at Delhi University specializing in full-stack and modern web technologies.",
  "Passionate about building impactful AI/ML systems and futuristic digital solutions.",
];

export const contactLinks = [
  {
    label: "Email",
    value: "surajsahumrj@gmail.com",
    href: "mailto:surajsahumrj@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/surajsahumrj",
    href: "https://github.com/surajsahumrj",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/surajsahumrj",
    href: "https://www.linkedin.com/in/surajsahumrj/",
  },
];
