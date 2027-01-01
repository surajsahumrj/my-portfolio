// Small, integer-grid glyphs for navigation and section headings.
const paths = {
  mail: 'M1 2h14v1h1v10h-1v1H1v-1H0V3h1zm2 2v1h2v1h2v1h2V6h2V5h2V4zm-1 2v6h12V6h-1v1h-2v1H9v1H7V8H5V7H3V6z',
  pin: 'M5 0h6v1h2v2h1v6h-1v2h-2v2h-1v1H9v2H7v-2H6v-1H5v-2H3V9H2V3h1V1h2zm0 2v1H4v5h1v2h1v1h1v1h2v-1h1v-1h1V8h1V3h-1V2zm2 2h2v1h1v2H9v1H7V7H6V5h1z',
  code: 'M4 3h2v2H4v2H2v2h2v2h2v2H4v-2H2V9H0V7h2V5h2zm6 0h2v2h2v2h2v2h-2v2h-2v2h-2v-2h2V9h2V7h-2V5h-2z',
  down: 'M7 1h2v10h2V9h2V7h2v2h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1V7h2v2h2v2h2z',
  up: 'M7 15h2V5h2v2h2v2h2V7h-2V5h-2V3H9V1H7v2H5v2H3v2H1v2h2V7h2V5h2z',
  external: 'M4 2h10v10h-2V6h-2v2H8v2H6v2H4v2H2v-2h2v-2h2V8h2V6h2V4H4z',
  download: 'M7 0h2v7h2V5h2v2h-2v2H9v2H7V9H5V7H3V5h2v2h2zM1 11h2v2h10v-2h2v4H1z',
  search: 'M4 1h5v1h2v2h1v5h-1v1h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1h-1v-1H9v1H4v-1H2V9H1V4h1V2h2zm0 2v1H3v5h1v1h5V9h1V4H9V3z',
  moon: 'M6 1h4v1H8v2H7v3h1v1h1v1h3V8h2V6h1v4h-1v2h-2v2h-2v1H6v-1H4v-1H3v-1H2v-2H1V6h1V4h1V3h1V2h2zm-1 3v1H4v1H3v4h1v1h1v1h1v1h4v-1h1v-1H8v-1H7V9H6V8H5z',
  sun: 'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM12 12h2v2h-2zM2 12h2v2H2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1zm0 2v4h4V6z',
};

export function PixelIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="pixel" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" fillRule="evenodd">
      <path d={paths[name]} />
    </svg>
  );
}

export function Briefcase() {
  return (
    <svg className="sprite" aria-hidden="true" viewBox="0 0 32 28" shapeRendering="crispEdges">
      <path fill="#b04938" d="M8 6V2h2V0h12v2h2v4h6v2h2v16h-2v2H2v-2H0V8h2V6zm4 0h8V3h-8z" fillRule="evenodd" />
      <path fill="#e77948" d="M2 10h28v14H2z" />
      <path fill="#ffc27f" d="M2 6h28v2h2v6h-2v2H2v-2H0V8h2z" />
      <path fill="#fff1c3" d="M12 12h8v7h-8z" />
      <path fill="#c35438" d="M14 14h4v3h-4z" />
    </svg>
  );
}

export function Envelope() {
  return (
    <svg className="sprite" aria-hidden="true" viewBox="0 0 32 26" shapeRendering="crispEdges">
      <path fill="#ce5132" d="M2 2h28v2h2v18h-2v2H2v-2H0V4h2z" />
      <path fill="#ff9c60" d="M0 6h4v2h4v2h4v2h8v-2h4V8h4V6h4v14h-2v2H2v-2H0z" />
      <path fill="#ffca82" d="M4 20v-2h4v-2h4v-2h8v2h4v2h4v2h2v2H2v-2z" />
      <path fill="#fff1c3" d="M2 2h28v2h-2v2h-4v2h-4v2h-8V8H8V6H4V4H2z" />
    </svg>
  );
}

const aboutSymbols = {
  cap: <>
    <path fill="#4872bf" d="M3 8h10v5h-2v1H5v-1H3z"/>
    <path fill="#8fbaff" d="M0 5h2V4h2V3h2V2h4v1h2v1h2v1h2v2h-2v1h-2v1h-2v1H6V9H4V8H2V7H0z"/>
    <path fill="#e89541" d="M7 5h8v6h1v3h-3v-3h1V6H7z"/>
  </>,
  terminal: <>
    <path fill="#38977e" d="M1 1h14v1h1v12h-1v1H1v-1H0V2h1z"/>
    <path fill="#173357" d="M1 4h14v9H1z"/>
    <path fill="#84f2c6" d="M1 2h14v2H1zm2 4h2v1h1v1h1v2H6v1H5v1H3v-1h1v-1h1V8H4V7H3zm5 5h5v1H8z"/>
  </>,
  medal: <>
    <path fill="#df4e62" d="M4 9h8v7h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4z"/>
    <path fill="#f6953d" d="M5 0h6v1h2v2h1v6h-1v2h-2v1H5v-1H3V9H2V3h1V1h2z"/>
    <path fill="#ffdf83" d="M5 2h6v1h1v6h-1v1H5V9H4V3h1z"/>
    <path fill="#dc7639" d="M7 3h2v2h2v1h-1v1H9v1H7V7H6V6H5V5h2z"/>
  </>,
  cup: <>
    <path fill="#d48035" fillRule="evenodd" d="M0 2h16v5h-1v1h-1v1H2V8H1V7H0zm2 2v2h1v1h10V6h1V4zM7 9h2v4h3v1H4v-1h3z"/>
    <path fill="#ffbc42" d="M3 1h10v7h-1v1h-1v1h-1v1H6v-1H5V9H4V8H3z"/>
    <path fill="#fff2ab" d="M5 2h2v5H5z"/>
    <path fill="#945030" d="M3 14h10v2H3z"/>
  </>,
};

export function AboutSymbol({ name }: { name: keyof typeof aboutSymbols }) {
  return <svg aria-hidden="true" shapeRendering="crispEdges" viewBox="0 0 16 16">{aboutSymbols[name]}</svg>;
}
