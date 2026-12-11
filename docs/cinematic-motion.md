# Beyond the Orbit

The motion pass builds on the existing orbital layout and uses the same React routes, product data and genuine screenshots. Native scrolling drives the story. The recruiter profile uses its existing content-first layout.

| Chapter | Motion |
| --- | --- |
| Introduction | Masked name, short role and action entrance, drawn orbital paths, and separate desktop movement for Earth, stars, typography and rings. |
| Engineering journey | Sticky editorial heading, progressive timeline fill, active year markers and a directional reveal of the AutoMarket reference. |
| Technical DNA | Staggered category and technology controls, an animated active connector, and keyed evidence transitions. |
| Selected work | Six-step scene meter, directional masks with product-specific edges, stable image frames and crossfades when the screenshot changes. Archive titles enter independently. |
| Inside my engineering | Sequential system nodes, drawn connectors, an active-stage pulse and a transition for the selected explanation. |
| Professional experience | Timeline fill follows the reading position. Current markers highlight and contribution lines enter in sequence. |
| Beyond the code | Credential cards and preview images reveal on entry. The preview supports short entrance and exit transitions where available. |
| What I bring | Kinetic heading, accent rules and sequential capability evidence. |
| Next chapter | Drawn closing orbits, masked heading and short action sequence. |
| Project articles | Article title, section and workflow reveals, architecture rule, reading progress and small desktop screenshot parallax where native scroll timelines are available. |

## Implementation

`src/motion/cinematic.css` defines motion tokens, responsive movement and reduced-motion styles. `src/motion/useCinematicMotion.js` observes scoped entrances and coalesces scroll reads and writes into a single animation frame per update. It leaves content visible before initialization. The effect removes listeners, observers, frame requests and scroll styles on cleanup or when the motion preference changes. The existing sticky scene hook still owns scene progression. React updates when the selected scene or chapter changes, while decorative motion uses style properties.

`src/App.js` and `src/components/ProjectStudy.jsx` attach the motion scope. `src/components/Layout/Navigation.jsx` tracks the chapter at a viewport reading line and hosts the progress indicator. The hero, skills, project, engineering, credential and contact components supply the visual layers and their interactive state. `src/story.css` drops the earlier overlapping scroll effects. `scripts/check-motion.py` exercises the public UI in Chromium, Firefox and WebKit.

The featured project scenes still respond to native scroll in both directions and offer direct keyboard controls. Scroll changes stay quiet for assistive technology. Manual scene selection announces the selected text. Small and short viewports use a non-pinned layout. The reduced-motion preference disables parallax, scroll scrubbing and decorative transitions. The static build still generates project metadata and canonical URLs.

## Evidence

| Device | Before | After |
| --- | --- | --- |
| Desktop | [Screenshot](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-desktop.png) · [Scroll recording](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-desktop.webm) | [Screenshot](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-desktop.png) · [Scroll recording](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-desktop.webm) |
| Mobile | [Screenshot](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-mobile.png) · [Scroll recording](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-mobile.webm) | [Screenshot](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-mobile.png) · [Scroll recording](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-mobile.webm) |

[Project spread](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-desktop-projects.png) · [Architecture](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-desktop-engineering.png) · [Mobile finale](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-after-mobile-contact.png)

## Checks

Run `npm test -- --watchAll=false --runInBand` for unit tests and `npm run build` for production output. Install Python Playwright with its three browser engines and run `python scripts/check-motion.py http://localhost:3000` against a running app. The browser checks cover the nine required widths, short and resized viewports, project scenes in both directions, keyboard controls, reduced-motion changes, direct links, history navigation, all ten case studies, recruiter mode and the real résumé download.

Chromium, Firefox and WebKit passed the regression suite. Axe found zero violations across the desktop homepage, mobile homepage, open menu, certificate dialog, recruiter view and CapstoneX case study. [Axe results](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-axe.json)

The automated checks use desktop-installed browser engines. Physical-device frame rates and field INP were outside this measurement. Native article screenshot parallax depends on scroll-timeline support. Global chapter and project motion also runs in engines without that feature.


## Production measurements

| Profile | Performance before | Performance after | LCP before → after | CLS before → after |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 100 | 0.3 s → 0.3 s | 0.005 → 0.003 |
| Mobile | 96 | 89 and 94 | 1.1 s → 1.2 s | 0.006 → 0.004 |

Lighthouse reported 100 for accessibility, best practices and SEO in each listed run. The first motion build was slower in mobile audits. The final build avoids image and SVG entrance animation on small screens and defers the scroll geometry pass until there is scroll state to measure. The final mobile repeat crossed 90, while the first run remained one point below it. Differences in blocking time drove the spread between final mobile scores.

The same build command and gzip measurement recorded main JavaScript at 82.05 kB before and 83.83 kB after. Main CSS grew from 8.66 kB to 10.36 kB. The Lighthouse samples precede a 21-byte CSS adjustment that keeps the primary hero link at full opacity throughout its entrance. The production build, ESLint and all 11 Jest tests passed. [Mobile baseline](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-mobile-isolated.json) · [Final mobile run](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-final-mobile.json) · [Mobile repeat](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-final-mobile-repeat.json) · [Desktop baseline](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-before-desktop-isolated.json) · [Final desktop run](C:/Users/asus/.codex/visualizations/2026/12/10/01a25fd1-44fc-7923-b564-0f2b80f5f44a/motion-final-desktop.json)
