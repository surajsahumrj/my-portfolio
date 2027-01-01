import { PixelIcon } from './PixelIcons';
import { ProjectMark } from './PixelDetails';
import { Github, X } from 'lucide-react';
import { github, type Project } from '../data/portfolio';

function Links({ project }: { project: Project }) {
  const { name, slug, live } = project;
  return (
    <>
      <a href={live} target="_blank" rel="noopener noreferrer">Live demo<span className="sr"> of {name}</span> <PixelIcon name="external" /></a>
      <a href={`${github}/${slug}`} target="_blank" rel="noopener noreferrer" aria-label={`${name} source on GitHub`}><Github /></a>
    </>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { name, slug, category, description, stack, image, live, question, notes } = project;
  return (
    <>
      <article className={index === 0 ? 'project featured' : 'project'} data-category={category} data-project={slug}>
        <a href={live} className="preview" target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${name} demo at ${new URL(live).hostname} in a new tab`}>
          <div className="browser-frame">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{new URL(live).hostname}</span></div>
            <img {...image} alt="" loading="lazy" decoding="async" />
          </div>
        </a>
        <div className="project-copy">
          <div className="eyebrow"><span>{String(index + 1).padStart(2, '0')}</span> / {category}</div>
          <h3><ProjectMark slug={slug} />{name}</h3>
          <p>{description}</p>
          <ul className="stack" aria-label="Technologies">
            {stack.map(item => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-actions">
            <button hidden data-dialog={slug} aria-haspopup="dialog" type="button">
              <PixelIcon name="code" />How it works<span className="sr"> for {name}</span>
            </button>
            <Links project={project} />
          </div>
        </div>
      </article>
      <dialog id={slug} aria-labelledby={slug + '-title'} className="case">
        <div className="dialog-body">
          <div className="dialog-top">
            <h3 id={slug + '-title'}>{name}</h3>
            <button className="icon close" type="button" aria-label="Close project"><X /></button>
          </div>
          <h4>{question}</h4>
          {notes.map(([title, copy]) => <div className="note" key={title}><strong>{title}</strong><p>{copy}</p></div>)}
          <div className="project-actions"><Links project={project} /></div>
        </div>
      </dialog>
    </>
  );
}
