// Publish route metadata in HTML so link previews work without running React.
const fs = require('fs');
const path = require('path');
const projects = require('../src/data/projects.json');
const domain = 'https://www.kunaluniverse.tech';
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );
const template = fs.readFileSync('build/index.html', 'utf8');
const profile = {
  '@type': 'Person',
  name: 'Kunal Khaire',
  url: domain + '/',
  jobTitle: 'AI Application Developer & Full-Stack Engineer',
  sameAs: [
    'https://github.com/kunalkhaire302',
    'https://www.linkedin.com/in/kunal-khaire/',
  ],
};
const routes = [
  {
    url: '/',
    title: 'Kunal Khaire — AI Application Developer & Full-Stack Engineer',
    description:
      'Explore Kunal Khaire’s engineering journey, four flagship products and the decisions behind their architecture.',
  },
  {
    url: '/recruiter',
    title: 'Recruiter profile | Kunal Khaire',
    description:
      'Review Kunal Khaire’s education, technical skills, internships and individual project contributions. Download his résumé or get in touch.',
  },
  ...projects.map((project) => ({
    url: '/projects/' + project.slug,
    title: project.title + ' | Kunal Khaire',
    description: project.description,
    project,
  })),
];
for (const { url, title, description, project } of routes) {
  const canonical = domain + url;
  const image = domain + (project?.heroImage?.src || '/orbit/social.jpg');
  const schema = project
    ? {
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description,
        codeRepository: project.github,
        url: canonical,
      }
    : profile;
  const metadata = [
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', canonical],
    ['property', 'og:type', project ? 'article' : 'website'],
    ['property', 'og:image', image],
    [
      'property',
      'og:image:alt',
      project?.heroImage?.alt || 'Kunal Khaire’s engineering portfolio',
    ],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', image],
  ]
    .map(
      ([attr, key, value]) =>
        '<meta ' + attr + '="' + key + '" content="' + escape(value) + '"/>',
    )
    .join('\n');
  const preload =
    url === '/'
      ? '<link rel="preload" as="image" fetchpriority="high" imagesrcset="/orbit/earth-240.webp 240w, /orbit/earth-420.webp 420w, /orbit/earth-850.webp 850w" imagesizes="(max-width: 700px) 211px, (max-width: 1440px) 28vw, 420px"/>'
      : '';
  const head =
    preload +
    metadata +
    '\n<link rel="canonical" href="' +
    canonical +
    '"/><script type="application/ld+json">' +
    JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(
      /</g,
      '\\u003c',
    ) +
    '</script>';
  const dir = path.join('build', url);
  fs.mkdirSync(dir, { recursive: true });
  const html = template
    .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + '</title>')
    .replace(
      /<meta name="description"[^>]*>/,
      '<meta name="description" content="' + escape(description) + '"/>',
    )
    .replace('</head>', head + '</head>');
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}
fs.writeFileSync(
  'build/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.map((r) => '<url><loc>' + domain + r.url + '</loc></url>').join('') +
    '</urlset>',
);

fs.writeFileSync(
  'build/404.html',
  template
    .replace('</head>', '<meta name="robots" content="noindex"/></head>')
    .replace(
      /<title>.*?<\/title>/,
      '<title>Page not found | Kunal Khaire</title>',
    ),
);
