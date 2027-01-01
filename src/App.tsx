import { Github, Linkedin, Menu, Plus, X } from 'lucide-react';
import { Cat } from './components/Cat';
import { Toolkit } from './components/PixelDetails';
import { AboutSymbol, Briefcase, PixelIcon } from './components/PixelIcons';
import { ProjectCard } from './components/ProjectCard';
import { Contact } from './components/Contact';
import { Commands } from './components/Commands';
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
          <img src="/mark.svg" alt="" width="40" height="40" />suraj<span>.</span>dev
        </a>
        <div className="controls">
          <button hidden id="launcher" data-dialog="commands" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" type="button">
            <PixelIcon name="search" /><span className="sr">Quick actions </span><kbd>Ctrl K</kbd>
          </button>
          <button id="theme" className="icon" type="button" aria-label="Dark mode" aria-pressed="true" hidden>
            <PixelIcon name="sun" /><PixelIcon name="moon" />
          </button>
          <a className="button small" href={resume} download><span>Resume</span><PixelIcon name="download" /></a>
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
    <section id="hero" className="hero wrap" aria-labelledby="name">
      <div className="scene" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <div className="intro">
        <p className="availability"><span />Open to collaboration</p>
        <h1 id="name">Suraj Sahu<span aria-hidden="true" /></h1>
        <p className="role">Full-stack developer <span>/</span> AI &amp; ML</p>
        <p className="intro-copy">I use Python and React to help developers find code and athletes find teammates.</p>
        <div className="hero-actions">
          <a href="#projects" className="button solid">View projects <PixelIcon name="down" /></a>
          <a href="#contact" className="button">Get in touch <PixelIcon name="external" /></a>
        </div>
        <div className="socials">
          <a href={github} className="icon" aria-label="GitHub"><Github /></a>
          <a href={linkedin} className="icon" aria-label="LinkedIn"><Linkedin /></a>
          <a href={`mailto:${email}`} className="icon" aria-label="Email Suraj"><PixelIcon name="mail" /></a>
          <span className="location"><PixelIcon name="pin" />Delhi, India <time id="clock" /></span>
        </div>
      </div>
      <Cat place="rooftop" />
    </section>
  );
}

function Projects() {
  const filters = ['All', ...new Set(projects.map(project => project.category))];
  return (
    <section id="projects" className="section">
      <div className="project-heading">
        <h2><svg className="sprite" aria-hidden="true" viewBox="0 0 32 26" shapeRendering="crispEdges">
          <path fill="#e67543" d="M0 2h2V0h10v2h2v2h14v2h2v16H0z"/>
          <path fill="#fff1cf" d="M4 6h22v10H4z"/>
          <path fill="#ffc37b" d="M0 8h32v10h-2v6H2v-2H0z"/>
          <path fill="#ff975e" d="M0 14h32v4h-2v6H2v-2H0z"/>
          <path fill="#dd6646" d="M2 22h28v2H2z"/>
        </svg>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects" hidden>
          {filters.map((filter, i) => (
            <button type="button" key={filter} data-filter={filter} aria-pressed={i === 0}>{filter}</button>
          ))}
        </div>
        <span className="sr" id="results" role="status"></span>
      </div>
      <div className="grid">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
      <a href={`${github}?tab=repositories`} className="more" data-all-only=""><Github /> All repositories <PixelIcon name="external" /></a>
    </section>
  );
}

function Experience() {
  return (
    <section className="section split" id="experience">
      <div>
        <h2><Briefcase />Experience</h2>
        <div className="studio">
          <img src="/delhi-workspace.webp" alt="" width="1120" height="630" loading="lazy" fetchPriority="low" decoding="async" />
          <Cat place="desk" />
        </div>
        <a id="resume" className="text-link" href={resume} download>Download resume <PixelIcon name="download" /></a>
      </div>
      <ol className="jobs">
        {experience.map(job => (
          <li key={job.org}>
            <div><h3>{job.org}</h3><span>{job.year}</span></div>
            <p className="org">{job.role}</p>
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
        <div className="about-title">
          <img className="portrait" src="/profile.webp" width="112" height="112" alt="Suraj Sahu" loading="lazy" decoding="async" />
          <h2>About me</h2>
        </div>
        <p>I study data science at IIT Madras and software development at the University of Delhi. I’m especially interested in search and natural language processing.</p>
        <p>Outside of code, I spend time behind the camera. I won first prize in the Lens of Change photography competition.</p>
      </div>
      <div className="details">
        <details open>
          <summary><AboutSymbol name="cap" /> Education <Plus /></summary>
          {education.map(item => (
            <div className="degree" key={item.school}>
              <h3>{item.degree}</h3><p>{item.school}</p><small>{item.years}</small>
            </div>
          ))}
        </details>
        <details id="skills">
          <summary><AboutSymbol name="terminal" /> Technical skills <Plus /></summary>
          <dl>{skills.map(([name, items]) => <div key={name}><dt>{name}</dt><dd>{items}</dd></div>)}</dl>
        </details>
        <details id="certifications">
          <summary><AboutSymbol name="medal" /> Certifications <Plus /></summary>
          <ul>{certifications.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
        <details id="achievements">
          <summary><AboutSymbol name="cup" /> Achievements <Plus /></summary>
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
      <main id="main">
        <Hero />
        <div className="wrap">
          <Toolkit />
          <Projects />
          <Experience />
          <About />
          <Contact />
          <div className="postcard">
            <div className="street">
              <img src="/delhi-postbox.webp" alt="" width="1620" height="540" loading="lazy" fetchPriority="low" decoding="async" />
              <Cat place="postbox" />
            </div>
          </div>
        </div>
      </main>
      <footer className="wrap">
        <span><img src="/mark.svg" alt="" width="28" height="28" />© {new Date().getFullYear()} Suraj Sahu</span>
        <span id="cat-count" role="status"></span>
        <a href="#hero">Back to top <PixelIcon name="up" /></a>
      </footer>
      <Commands navigation={navigation} />
    </>
  );
}
