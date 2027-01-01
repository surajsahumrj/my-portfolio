import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import App from './src/App';

// Keep React for authoring. Only the small interaction script ships to the browser.
export default defineConfig({
  plugins: [{
    name: 'render-portfolio',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<!--portfolio-->', () => renderToStaticMarkup(createElement(App)));
      },
    },
  }],
  build: { target: 'es2020', modulePreload: { polyfill: false } },
});
