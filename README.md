# Suraj Sahu

Portfolio for [surajsahumrj.netlify.app](https://surajsahumrj.netlify.app/).

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the site, create `dist/` and verify the HTML, links, assets and JavaScript size. Run `npm run preview` to inspect the production build. Use `npm test` to repeat the checks against an existing build.

## Navigation

Use Ctrl K (⌘ K on Mac) or the search icon to jump to a project, navigate, switch themes or access contact details. On the project cards, **How it works** opens implementation notes. These and the command menu support keyboard navigation and Escape.

## Editing

- Edit projects, education, experience, skills, certifications and contact URLs in `src/data/portfolio.ts`. Project slugs match repository names. Filters follow the categories in the data.
- Edit the introduction and section markup in `src/App.tsx`. Vite renders the React components to HTML at build time. Only `src/main.ts` runs in the browser.
- Update styles, themes and breakpoints in `src/index.css`. Space Grotesk and Manrope are served locally. The two Delhi skyline illustrations have desktop and phone versions. CSS loads just the current scene and size.
- Keep the downloadable PDF and optimized WebP images in `public/`. Source PNGs in `originals/` stay out of the published directory.
- To enable the contact form, set `VITE_WEB3FORMS_ACCESS_KEY` in Netlify’s build environment or in a local `.env.local` file and rebuild. Vite embeds this public form identifier in the client bundle. Never use a private credential here. Without the variable, visitors can still use the direct email, LinkedIn and GitHub links.

## Netlify

Use the existing **surajsahumrj** project with `surajsahumrj/my-portfolio` and production branch `main`. The repository link must be set in Netlify under Continuous deployment. The build settings are checked in as `netlify.toml`. The base directory is the repository root, the build command is `npm run build` and the publish directory is `dist`.

After a push, confirm that the production deploy’s commit matches GitHub. Smoke-test navigation, filters, the résumé download and contact links on a small screen and a desktop. Keep local Netlify metadata in the ignored `.netlify/` directory.
