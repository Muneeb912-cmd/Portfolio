// Runs after the client and server builds: writes the page text, metadata,
// structured data, and sitemap into dist/ so crawlers don't depend on JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const server = await import(pathToFileURL('dist-ssr/entry-server.js'));
const { site, profile, organization, socials, skills, education, featuredProjects, render } = server;

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const image = `${site.url}og-image.png`;
const id = (name) => `${site.url}#${name}`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': id('website'), url: site.url, name: profile.name, inLanguage: 'en' },
    { '@type': 'ProfilePage', '@id': id('page'), url: site.url, name: site.title, isPartOf: { '@id': id('website') }, mainEntity: { '@id': id('person') } },
    {
      '@type': 'Person',
      '@id': id('person'),
      name: profile.name,
      jobTitle: profile.role,
      description: site.description,
      url: site.url,
      image,
      email: `mailto:${profile.email}`,
      worksFor: { '@type': 'Organization', ...profile.employer },
      affiliation: { '@type': 'Organization', name: organization.name },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
      address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
      sameAs: socials.map((social) => social.url),
      knowsAbout: skills.flatMap((skill) => skill.items),
    },
    {
      '@type': 'ItemList',
      name: 'Selected projects',
      itemListElement: featuredProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@type': 'SoftwareSourceCode', name: project.name, description: project.summary, codeRepository: project.repo, author: { '@id': id('person') } },
      })),
    },
  ],
};

const meta = [
  `<title>${escape(site.title)}</title>`,
  `<meta name="description" content="${escape(site.description)}" />`,
  `<meta name="author" content="${escape(profile.name)}" />`,
  '<meta name="robots" content="index, follow, max-image-preview:large" />',
  `<link rel="canonical" href="${site.url}" />`,
  '<meta property="og:type" content="profile" />',
  `<meta property="og:site_name" content="${escape(profile.name)}" />`,
  `<meta property="og:title" content="${escape(site.title)}" />`,
  `<meta property="og:description" content="${escape(site.description)}" />`,
  `<meta property="og:url" content="${site.url}" />`,
  `<meta property="og:image" content="${image}" />`,
  '<meta property="og:image:width" content="1200" />',
  '<meta property="og:image:height" content="630" />',
  `<meta property="og:image:alt" content="${escape(`${profile.name}, ${profile.role}`)}" />`,
  '<meta name="twitter:card" content="summary_large_image" />',
  `<meta name="twitter:title" content="${escape(site.title)}" />`,
  `<meta name="twitter:description" content="${escape(site.description)}" />`,
  `<meta name="twitter:image" content="${image}" />`,
  `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
].join('\n    ');

let html = readFileSync('dist/index.html', 'utf8');
for (const [marker, value] of [['<!--seo-->', meta], ['<!--app-->', render()]]) {
  if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
  html = html.replace(marker, () => value);
}
writeFileSync('dist/index.html', html);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
);

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${site.url}`);
