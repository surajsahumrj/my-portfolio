import { ArrowUpRight, Github } from 'lucide-react';
import { github, type Project } from '../data/portfolio';

export function ProjectCard({ project }: { project: Project }) {
  const { name, slug, category, description, stack, image, live } = project;
  return (
    <article className="project" data-category={category}>
      <a href={live} className="preview" data-project={slug} target="_blank" rel="noopener noreferrer"
        aria-label={`Open ${name} demo in a new tab`}>
        <img src={image} alt="" width="900" loading="lazy" decoding="async" />
      </a>
      <h3>{name}</h3>
      <p>{description}</p>
      <ul className="stack" aria-label="Technologies">
        {stack.map(item => <li key={item}>{item}</li>)}
      </ul>
      <div className="project-actions">
        <a href={live} target="_blank" rel="noopener noreferrer">Live demo<span className="sr"> of {name}</span> <ArrowUpRight /></a>
        <a href={`${github}/${slug}`} target="_blank" rel="noopener noreferrer"><Github /> Source<span className="sr"> for {name}</span></a>
      </div>
    </article>
  );
}
