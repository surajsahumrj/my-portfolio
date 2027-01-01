export function Cat({ place }: { place: 'rooftop' | 'desk' | 'postbox' }) {
  return (
    <button type="button" className="cat" hidden aria-pressed="false" aria-label={`Give the ${place} cat a heart`}>
      <svg viewBox="0 0 22 19" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#191533" d="M2 0h18v2h2v11h-2v2h-6v1h-1v1h-1v2h-2v-2H9v-1H8v-1H2v-2H0V2h2z"/>
        <path fill="#fff6dd" d="M2 1h18v2h1v9h-1v2h-7v1h-1v1h-2v-1H9v-1H2v-2H1V3h1z"/>
        <path className="dots" fill="#211b41" d="M5 7h2v2H5zm5 0h2v2h-2zm5 0h2v2h-2z"/>
        <g className="heart">
          <path fill="#dd3650" d="M6 3h4v1h2V3h4v1h1v3h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-1H9v-1H8V9H7V8H6V7H5V4h1z"/>
          <path fill="#ff7790" d="M7 4h2v1H8v1H7z"/>
        </g>
      </svg>
    </button>
  );
}
