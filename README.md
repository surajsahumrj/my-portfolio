# Suraj Sahu · Developer portfolio

[Visit the portfolio](https://surajsahumrj.netlify.app/) · [Projects](https://surajsahumrj.netlify.app/#projects) · [GitHub profile](https://github.com/surajsahumrj)

A personal site for my web development and applied AI projects, experience and education. The page arrives as HTML. TypeScript adds a command menu, filters, project notes and an optional contact form.

![Delhi skyline at dusk from the desktop theme](public/delhi-dusk.webp)

## Explore the site

Use **Ctrl + K** (**⌘ + K** on Mac) or select the search icon to jump to a project, switch themes or find contact details. Select **How it works** on a project card to see its implementation notes. Press **Escape** to close a dialog. The [command menu code](src/commands.ts) handles search and keyboard shortcuts.

Three cats are tucked into the rooftop, desk and postbox scenes. Tap a cat or focus it and press **Enter** to give it a pixel heart. The count lives only on the current page and resets on reload.

## How the site stays small

[Vite](vite.config.ts) renders [the React components](src/App.tsx) to static HTML during the build. [The browser script](src/main.ts) attaches events to that markup. The build checks that all JavaScript files in `dist/assets/` total **less than 16,000 bytes**.

## Local development

Use Node.js 22.12 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Type-check the project, generate `dist/` and run [build checks](scripts/check-build.mjs). |
| `npm test` | Repeat the checks on an existing build. |
| `npm run preview` | Serve the built site for a local review. |

The checks cover the name heading, unique section IDs, internal anchors, local files, image dimensions, dialog targets and JavaScript size. Each Delhi skyline image must stay under 105,000 bytes on mobile or 170,000 bytes on desktop. The desk and postbox illustrations load lazily and must stay under 85,000 and 130,000 bytes respectively. These checks do not test external sites or form delivery.

## Update the portfolio

- Edit [portfolio data](src/data/portfolio.ts) for projects, education, experience, skills, certificates and contact links. Project slugs match GitHub repository names. Include each screenshot’s original width and height to reserve its space while loading. Categories drive the filters. The project icons and tool list are in [PixelDetails.tsx](src/components/PixelDetails.tsx).
- Change the introduction or section markup in [App.tsx](src/App.tsx). Set colours, themes, breakpoints and the local Jersey 25 and Manrope fonts in [index.css](src/index.css).
- Keep the downloadable résumé and optimised WebP images in [public/](public/). CSS picks a desktop or mobile skyline for the active day or dusk theme. Source PNGs stay in [originals/](originals/), outside the published directory.
- For the optional form, set `VITE_WEB3FORMS_ACCESS_KEY` in the Netlify build environment or `.env.local` and rebuild. Vite embeds this public form identifier in the browser bundle. Keep private credentials out of `VITE_*` values. Direct email, LinkedIn and GitHub links work without the form.

## Deploy on Netlify

[netlify.toml](netlify.toml) sets Node.js 22, `npm run build` and the `dist` publish directory. The intended production source is the `main` branch of `surajsahumrj/my-portfolio`, with the repository root as the base. Manage the repository connection on the existing **surajsahumrj** Netlify project.

After deployment, compare the deployed commit with GitHub. Check the mobile menu, theme switch, filters, résumé download and contact links on a phone and a desktop.

## Version notes

[Package version 2.0.0](package.json) introduces the [pre-rendered portfolio](https://github.com/surajsahumrj/my-portfolio/commit/b81fbc2cf82df0aa976331f5a6507342242abf14), local assets, a smaller browser script and automated checks. The [next design update](https://github.com/surajsahumrj/my-portfolio/commit/d37bec151efe9c524665c1653ef670f2dcbe7329) added the Delhi artwork, keyboard controls and technical notes for each project. Keep local Netlify metadata in the ignored `.netlify/` directory.
