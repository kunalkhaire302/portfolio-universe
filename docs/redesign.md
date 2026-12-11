# KunalUniverse redesign

The homepage introduces Kunal, his target roles and availability in the opening viewport. Each flagship connects a real product screen to a workflow, an engineering decision and his contribution. The shareable recruiter profile puts the same evidence alongside his education, skills, résumé and contact details.

## Original site and implementation plan

The initial Git tree was clean. The React 19 project used Create React App, Tailwind, Framer Motion, a pathname-based case-study router and Vercel. It already contained ten sourced project records, credential previews, a downloadable PDF and direct contact links. The example environment configuration referenced EmailJS, while the actual contact component used email and clipboard actions.

Desktop and mobile baseline captures showed a large system diagram competing with the introduction. Staggered entrances delayed the actions, mobile technology badges crowded the first screen, and the featured cards showed generic blueprints despite having genuine screenshots available. Article metadata depended on JavaScript. The portfolio offered no compact recruiter view.

The implementation sequence was to retain the routes and content model, establish shared typography and chapter layouts, connect project evidence to the narrative, and build the recruiter profile. Browser checks then guided accessibility fixes, image sizing and removal of the unused motion runtime.

## Chapters and interactions

| Chapter | What the visitor can do |
| --- | --- |
| Introduction | Identify the candidate, see availability, download the résumé or jump directly to work. The Earth artwork locates the story in Shirpur. |
| Engineering journey | Follow the education and internship timeline along a progressively drawn SVG line. |
| Technical DNA | Select a discipline and technology to find related project evidence. |
| Selected work | Explore six scenes for each of four flagship products. Desktop scroll advances the sticky spread. Buttons provide direct selection at every size. |
| Inside my engineering | Trace PlacementX job processing and CapstoneX recommendation review one step at a time. |
| Professional experience | Review dated roles and contributions in an editorial timeline. |
| Beyond the code | Explore ambassador work, cloud training and six credential previews. |
| What I bring | Follow five engineering capabilities to supporting case studies. |
| Next chapter | Email Kunal, copy his address, download his résumé or use his professional profiles. |

Self-hosted DM Sans carries the technical copy. Instrument Serif and soft lilac mark chapter transitions. CSS handles typography, SVG connections and scroll-linked motion where the engine supports it. The project scene hook observes visible spreads and updates the scene only when its scroll range changes. Small screens and reduced-motion settings retain direct scene controls. Native links and page scrolling work independently of the effects.

## Routes and ownership

The redesigned routes are the homepage and all ten existing project articles. The new route is `/recruiter`. Choosing a mode stores a local preference. A direct chapter link opens the cinematic view, and each case study remains individually shareable.

The flagship slugs are `placementx`, `capstonex`, `automarket` and `carbon-footprint-ai`. The remaining project slugs are `portfolio-universe`, `file-sharing`, `smart-guard`, `evolvex-system`, `smartcsv` and `house-rent-predictor`. All use the existing `/projects/` prefix.

| Files | Responsibility |
| --- | --- |
| `src/App.js`, `src/data/chapters.js`, `src/components/Layout/Navigation.jsx` | Route selection, chapter anchors, mode preference and keyboard navigation |
| `src/data/projects.json`, `src/data/portfolioData.js` | Product evidence, skills, experience, education and credentials |
| `src/components/Sections/`, `src/components/UI/useProductScene.js` | Chapter compositions and scroll-driven project scenes |
| `src/components/ProjectStudy.jsx`, `src/components/Recruiter.jsx` | Detailed technical articles and the compact profile |
| `src/story.css`, `src/index.css`, `public/orbit/` | Layout, typography, motion, optimized imagery and font licences |
| `scripts/build-pages.cjs`, `public/robots.txt`, `vercel.json` | Route-specific static metadata, canonical URLs, social previews, structured data, sitemap and recovery page |

## Verification

The CI-mode production build succeeded. ESLint passed and Jest passed all 11 tests in six suites. The project uses JavaScript and has no standalone TypeScript check. The main JavaScript bundle measured 82.47 kB gzipped. The build reported an outdated Browserslist dataset and a Node deprecation warning.

Chromium rendered all twelve public pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels. All 108 combinations fit within the viewport. Browser checks exercised the 24 product scenes, native scrolling, architecture selection, technology links, mobile navigation, mode persistence, certificate focus restoration, the PDF download, clipboard copying and mail links. The deliberate unknown-route request produced the sole HTTP error.

Axe returned zero violations for the desktop and mobile homepages, open mobile menu, recruiter profile and CapstoneX article. Keyboard tests covered the skip link, modal focus, Escape and focus restoration. Physical-device and assistive-technology sessions remain useful follow-up checks.

A mobile Lighthouse lab run on the optimized homepage recorded 97 performance, 100 accessibility, 100 best practices and 100 SEO. Largest Contentful Paint was 1.2 seconds and Cumulative Layout Shift was 0.006. These measurements use the local compressed production build. Field interaction latency and hosted performance require traffic on the deployed site.

Firefox 159 and WebKit 27.2 passed the mobile menu, architecture, recruiter navigation, article contents and desktop deep-link checks. Both runs finished without page errors. Desktop Lighthouse performance varied from 82 while other browser tests were running to 100 in an isolated repeat. Both desktop runs scored 100 for accessibility, best practices and SEO. The isolated desktop run recorded LCP of 0.3 seconds and CLS of 0.005.

External checks fetched 50 distinct destinations. The 49 successful responses included project demos, pinned source paths and the corrected AWS credential link. LinkedIn returned HTTP 999 to the automated request. The portfolio uses the supplied profile URL.

## Recruiter review and follow-up

The opening screen supplies the name, role, availability and résumé. The recruiter page places core skills before the detailed project list. For engineering review, the case studies distinguish individual contributions, team context, architecture, recorded validation and future work. This was a simulated review. Actual recruiter reading time and interview conversion have not been measured.

Highest-priority follow-ups are redacted PlacementX workflow screenshots and a résumé refresh to reconcile historical project descriptions. Hackathon evidence and exact NPIT dates also need owner confirmation. [Product asset inventory](product-assets.md)

Desktop and mobile before-and-after captures, selected work, a case study, the recruiter page, browser results and Lighthouse output are in the local evidence directory. [Screenshots and measurements](<C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a>)
