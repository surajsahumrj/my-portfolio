import {
  ArrowDown, ArrowUp, ArrowUpRight, Award, Download, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Moon, Plus, Sun, Trophy, Wrench, X,
} from 'lucide-react';
import { ProjectCard } from './components/ProjectCard';
import { Contact } from './components/Contact';
import { certifications, education, email, experience, github, linkedin, projects, resume, skills } from './data/portfolio';

const navigation = [
  ['hero', 'Home'], ['projects', 'Projects'], ['experience', 'Experience'],
  ['about', 'About'], ['contact', 'Contact'],
];

function Header() {
  return (
    <header>
      <div className="wrap header-row">
        <a href="#hero" className="logo" aria-label="suraj.dev — Suraj Sahu, home">
          <img src="/mark.svg" alt="" width="36" height="36" /> suraj<span>.dev</span>
        </a>
        <div className="controls">
          <button id="theme" className="icon" type="button" aria-label="Dark mode" aria-pressed="false" hidden>
            <Sun /><Moon />
          </button>
          <a className="button small" href={resume} download><Download /> Resume</a>
          <button id="menu" className="icon" type="button" aria-expanded="false" aria-label="Navigation menu" aria-controls="nav" hidden>
            <Menu /><X />
          </button>
        </div>
        <nav id="nav" aria-label="Primary">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="intro">
        <p className="availability"><span />Open to collaboration</p>
        <h1 id="name">Suraj Sahu<span>.</span></h1>
        <p className="role">Full-stack developer focused on AI</p>
        <p className="intro-copy">I build tools to search GitHub, spot gaps in a résumé and connect athletes with coaches. I work mainly in Python and React.</p>
        <div className="hero-actions">
          <a href="#projects" className="button solid">View projects <ArrowDown /></a>
          <a href="#contact" className="button">Get in touch <ArrowUpRight /></a>
        </div>
        <div className="socials">
          <a href={github} className="icon" aria-label="GitHub"><Github /></a>
          <a href={linkedin} className="icon" aria-label="LinkedIn"><Linkedin /></a>
          <a href={`mailto:${email}`} className="icon" aria-label="Email Suraj"><Mail /></a>
          <span className="location"><MapPin />Delhi, India</span>
        </div>
      </div>
      <div className="visual">
        <img src="/profile.webp" className="portrait" alt="Suraj Sahu" width="800" height="800" fetchPriority="high" />
        <svg className="spark" viewBox="-50 -50 100 100" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x="-5" y="-49" width="10" height="98" transform={`rotate(${i * 30 + 10})`} />)}
        </svg>
        <div className="snippet" aria-hidden="true">
          <div className="file"><i /><i /><i /> <span>suraj.py</span></div>
          <code><b>stack</b> = [<em>"Python"</em>, <em>"React"</em>]<br /><b>focus</b> = <em>"Applied AI"</em><span /></code>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const filters = ['All', ...new Set(projects.map(project => project.category))];
  return (
    <section id="projects" className="section">
      <div className="project-heading">
        <h2>Selected projects<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter projects" hidden>
          {filters.map((filter, i) => (
            <button type="button" key={filter} data-filter={filter} aria-pressed={i === 0}>{filter}</button>
          ))}
        </div>
        <span className="sr" id="results" role="status"></span>
      </div>
      <div className="grid">
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
        <a href={`${github}?tab=repositories`} className="more" data-all-only="">
          <Github /><span>More on GitHub <ArrowUpRight /></span>
          <small>@surajsahumrj</small>
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section split" id="experience">
      <div>
        <h2>Experience<span>.</span></h2>
        <a id="resume" className="text-link" href={resume} download>Download resume <Download /></a>
      </div>
      <ol className="jobs">
        {experience.map(job => (
          <li key={job.org}>
            <div><h3>{job.role}</h3><span>{job.year}</span></div>
            <p className="org">{job.org}</p>
            <p>{job.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section className="section split" id="about">
      <div>
        <h2>About me<span>.</span></h2>
        <p>I study data science at IIT Madras and software development at the University of Delhi. I’m especially interested in search and natural language processing.</p>
        <p>Outside of code, I spend time behind the camera. I won first prize in the Lens of Change photography competition.</p>
      </div>
      <div className="details">
        <details open>
          <summary><GraduationCap /> Education <Plus /></summary>
          {education.map(item => (
            <div className="degree" key={item.school}>
              <h3>{item.degree}</h3><p>{item.school}</p><small>{item.years}</small>
            </div>
          ))}
        </details>
        <details id="skills">
          <summary><Wrench /> Technical skills <Plus /></summary>
          <dl>{skills.map(([name, items]) => <div key={name}><dt>{name}</dt><dd>{items}</dd></div>)}</dl>
        </details>
        <details id="certifications">
          <summary><Award /> Certifications <Plus /></summary>
          <ul>{certifications.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
        <details id="achievements">
          <summary><Trophy /> Achievements <Plus /></summary>
          <ul><li>First prize in Lens of Change, a photography competition</li><li>10+ open-source projects on <a href={github}>GitHub</a></li></ul>
        </details>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="wrap">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Suraj Sahu</span>
        <a href="#hero">Back to top <ArrowUp /></a>
      </footer>
    </>
  );
}
