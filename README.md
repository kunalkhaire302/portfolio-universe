# KunalUniverse

Kunal Khaire’s engineering portfolio has two entry points. The homepage follows nine chapters from his education to the products he builds. The recruiter profile brings education, skills, contributions, experience and contact information together on one page.

## Run locally

Use `npm ci` to install the locked dependencies and `npm start` to start the Create React App development server.

```sh
npx eslint src --no-cache
npm test -- --watchAll=false --runInBand
npm run build
```

The production build also generates a sitemap, a recovery page and HTML metadata for each project and the recruiter profile. Vercel serves the generated files in `build/`. The contact actions use email, telephone and the browser clipboard. The portfolio does not require service credentials.

## Maintain the content

- Edit `src/data/projects.json` for project scenes, individual contributions, architecture, status, reviewed repository revisions and screenshot captions.
- Edit `src/data/portfolioData.js` for education, experience, skills, contact details and credentials. The downloadable résumé is `public/Kunal_Khaire_Resume.pdf`.
- Store reviewed product screenshots in `public/case-studies/`. The asset inventory records the available workflow views and the remaining gap.
- Use `src/data/chapters.js` for chapter labels, `src/story.css` for editorial layouts and motion, and `src/index.css` for base tokens and credential/contact styles.

The redesign report covers the initial audit, implementation decisions, acceptance checks and limitations. [Redesign report](docs/redesign.md) · [Product asset inventory](docs/product-assets.md) · [Cinematic motion and browser checks](docs/cinematic-motion.md)

[Production domain](https://www.kunaluniverse.tech/)
