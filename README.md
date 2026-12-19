# shivakhiyani.github.io

Personal site built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

- **Profile content** (timeline, projects, skills, links): `src/data/site.ts`
- **Blog posts**: add a Markdown file to `src/content/blog/` with `title`, `description`, `date`, `category` (and optionally `draft: true`)
- **Design tokens** (colors, fonts, spacing, dark mode): `src/styles/global.css`
