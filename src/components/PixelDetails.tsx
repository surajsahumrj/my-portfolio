import type { Project } from '../data/portfolio';

// Each 20 x 20 mark represents the purpose of a project.
const badges = {
  'repo-radar': <>
    <path fill="#6450cb" d="M6 1h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1H6v-1H4v-2H2v-2H1V6h1V4h2V2h2z"/>
    <path fill="#2b2366" d="M6 3h8v1h2v2h1v8h-1v2h-2v1H6v-1H4v-2H3V6h1V4h2z"/>
    <path fill="#ac99ff" d="M9 3h1v5H9zM3 9h5v1H3zm9 0h5v1h-5zm-3 3h1v5H9z"/>
    <path fill="#7ef4dd" d="M9 9h2V7h2V5h2V3h2v2h-2v2h-2v2h-2v2H9zM5 12h2v2H5zM6 5h2v2H6z"/>
  </>,
  'skillmatch-app': <>
    <path fill="#873e30" d="M6 1h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1H6v-1H4v-2H2v-2H1V6h1V4h2V2h2z"/>
    <path fill="#ffa149" d="M6 2h8v1h2v2h1v1h1v8h-1v1h-1v2h-2v1H6v-1H4v-2H3v-1H2V6h1V5h1V3h2z"/>
    <path fill="#f0652b" d="M14 3h2v2h1v1h1v8h-1v1h-1v2h-2v1H6v-1H4v-2H3v-1h7v-1h3v-2h2V6h-1z"/>
    <path fill="#572c35" d="M9 2h2v7h7v2h-7v7H9v-7H2V9h7zM3 5h2v1h1v2h1v5H6v2H5v1H3v-1h1v-2h1V8H4V6H3zm12 0h2v1h-1v2h-1v5h1v2h1v1h-2v-1h-1v-2h-1V8h1V6h1z"/>
  </>,
  'the-shaj-gallery': <>
    <path fill="#ae5632" d="M0 2h20v16H0z"/>
    <path fill="#ffcf7d" d="M1 3h18v14H1z"/>
    <path fill="#8fe1f9" d="M3 5h14v10H3z"/>
    <path fill="#fff2a8" d="M5 6h3v3H5z"/>
    <path fill="#13856b" d="M3 12h2v-2h2v1h2v2h8v2H3z"/>
    <path fill="#376584" d="M7 14h2v-2h1v-2h2V8h2v2h1v2h2v3H7z"/>
  </>,
  'echos-of-silence': <>
    <path fill="#953985" d="M3 2h14v2h2v10h-2v2H9v1H7v1H5v1H3v-4H1V4h2z"/>
    <path fill="#f293df" d="M3 3h14v2h1v7h-2v2H8v1H6v1H4v-3H2V5h1z"/>
    <path fill="#fff3fe" d="M4 5h6V4H4zM4 8h2v2H4zm5 0h2v2H9zm5 0h2v2h-2z"/>
  </>,
  'emoji-url-game': <>
    <path fill="#268573" d="M4 4h4v1h4V4h4v1h2v3h1v4h1v4h-1v1h-4v-1h-1v-2H6v2H5v1H1v-1H0v-4h1V8h1V5h2z"/>
    <path fill="#71e3bf" d="M4 5h4v1h4V5h4v1h1v3h1v4h1v2h-3v-1h-1v-2H5v2H4v1H1v-2h1V9h1V6h1z"/>
    <path fill="#25204c" d="M5 7h2v1h1v2H7v1H5v-1H4V8h1z"/>
    <path fill="#ec4860" d="M14 7h2v2h-2z"/><path fill="#6049bc" d="M11 9h2v2h-2z"/>
  </>,
};

export function ProjectMark({ slug }: { slug: Project['slug'] }) {
  return (
    <svg className="project-mark" viewBox="0 0 20 20" aria-hidden="true" shapeRendering="crispEdges">
      {badges[slug]}
    </svg>
  );
}

const tools = {
  Python: <>
    <path fill="#438ed0" d="M5 2h2V1h6v1h1v6h-1v1H6v1H5v1H4v4H2v-1H1V7h1V6h8V5H5z"/>
    <path fill="#ffbf37" d="M15 5h3v1h1v7h-1v1h-8v1h5v3h-2v1H7v-1H6v-6h1v-1h7v-1h1z"/>
    <path fill="white" d="M7 2h2v2H7zm4 14h2v2h-2z"/>
  </>,
  React: <>
    <path fill="#25bee3" d="M8 8h4v4H8z"/>
    {[0,60,120].map(angle => <path key={angle} transform={`rotate(${angle} 10 10)`} fill="none" stroke="#27bce2" strokeWidth="1.3" d="M1 9h1V8h2V7h12v1h2v1h1v2h-1v1h-2v1H4v-1H2v-1H1z"/>)}
  </>,
  JavaScript: <>
    <path fill="#ffc941" d="M1 1h18v18H1z"/>
    <path fill="#282034" d="M8 8h2v8H9v1H5v-1H4v-2h2v1h2zm5 0h4v2h-3v1h2v1h1v4h-1v1h-4v-2h3v-1h-2v-1h-1V9h1z"/>
  </>,
  FastAPI: <>
    <path fill="#15b495" d="M6 1h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1H6v-1H4v-2H2v-2H1V6h1V4h2V2h2z"/>
    <path fill="#fffbe7" d="M9 4h5v1h-1v2h-1v1h-1v1h4v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-3h1v-3H5v-1h1V8h1V6h1V5h1z"/>
  </>,
  MongoDB: <>
    <path fill="#4fb949" d="M9 1h2v2h2v2h1v2h1v7h-1v2h-2v1H8v-1H6v-2H5V7h1V5h1V3h2z"/>
    <path fill="#1e894c" d="M10 2h1v1h2v2h1v2h1v7h-1v2h-2v1h-2z"/>
    <path fill="#a4ca87" d="M9 7h1v6h1v7H9z"/>
  </>,
  Git: <>
    <path fill="#f55838" d="M9 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v-1H8v-1H7v-1H6v-1H5v-1H4v-1H3v-1H2v-1H1v-1H0V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1h1z"/>
    <path fill="white" d="M6 3h2v1h1v1h2v2h1v1h1v1h2v3h-3v-2h-1V9h-1v4h1v3H8v-3h1V8H8V6H7V5H6z"/>
  </>,
};

export function Toolkit() {
  return (
    <ul className="toolkit" aria-label="Tools I use">
      {Object.entries(tools).map(([name, mark]) => (
        <li key={name}>
          <svg viewBox="0 0 20 20" aria-hidden="true" shapeRendering="crispEdges">{mark}</svg>
          {name}
        </li>
      ))}
    </ul>
  );
}
