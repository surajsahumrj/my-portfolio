import { FileCode2, Mail, SunMoon, X } from 'lucide-react';
import { PixelIcon } from './PixelIcons';
import { email, projects, resume } from '../data/portfolio';

export function Commands({ navigation }: { navigation: string[][] }) {
  return (
    <dialog className="palette" id="commands" aria-label="Quick actions">
      <div className="search-box">
        <PixelIcon name="search" />
        <input autoComplete="off" type="search" placeholder="Jump to a section or project…" aria-label="Search quick actions" />
        <button type="button" className="icon close" aria-label="Close quick actions"><X /></button>
      </div>
      <div className="command-list">
        {navigation.map(([id, label]) => (
          <a key={id} href={`#${id}`}><PixelIcon name="down" />{label}<span>Section</span></a>
        ))}
        {projects.map(({ slug, name }) => (
          <button key={slug} type="button" data-dialog={slug} aria-haspopup="dialog"><FileCode2 />{name}<span>Project</span></button>
        ))}
        <button type="button" id="toggle-scene"><SunMoon />Switch theme<span>Day / dusk</span></button>
        <a href={resume} download><PixelIcon name="download" />Download resume<span>PDF</span></a>
        <a href={`mailto:${email}`}><Mail />Email Suraj<PixelIcon name="external" /></a>
        <p id="no-result" role="status" hidden>No results. Try “projects” or “resume”.</p>
      </div>
    </dialog>
  );
}
