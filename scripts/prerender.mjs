// Build-time prerender: renders every public route to static HTML in dist/
// so search engines and AI crawlers that do not run JavaScript see full content.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { render } = await import(join(root, 'dist-server/entry-server.js'));
const template = readFileSync(join(root, 'dist/index.html'), 'utf-8');
const SITE = 'https://hussain-web-solutions.vercel.app';

const routes = [
  ['/', 'Hussain Web Solutions | Web Development, Shopify and AI Automation Agency', 'Hussain Web Solutions is a web development agency for WordPress, WooCommerce, Shopify, custom web applications and AI automation across Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe.'],
  ['/work', 'Projects | Hussain Awan | WordPress + Shopify + AI Automation Developer', 'Explore projects by Hussain Awan, WordPress + Shopify + AI Automation Developer: Custom Shopify storefronts, React web platforms, and automated business systems.'],
  ['/services', 'WordPress Shopify and AI Automation Services | Hussain Web Solutions', 'Hussain Web Solutions agency services: WordPress, WooCommerce, Shopify, React web applications, ERP and CRM systems, AI automation and technical SEO for international businesses.'],
  ['/markets', 'Web Development Agency for Pakistan UAE Saudi UK USA Canada Australia Europe | Hussain Web Solutions', 'Hussain Web Solutions delivers WordPress, Shopify, WooCommerce, custom web applications and AI automation remotely for businesses in Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe.'],
  ['/about', 'About Hussain Web Solutions | Web Development and AI Automation Agency', 'About Hussain Web Solutions, a web development, e-commerce and AI automation agency led by Hussain Awan, serving Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe.'],
  ['/faq', 'Frequently Asked Questions | Hiring Web Developer Hussain Awan', 'Common questions answered about hiring WordPress + Shopify + AI Automation Developer Hussain Awan: Development timelines, pricing, Shopify setups, and automation.'],
  ['/contact', 'Contact Hussain Awan | Hire WordPress + Shopify + AI Automation Developer', 'Contact Hussain Awan for WordPress, WooCommerce, Shopify or practical AI automation work.'],
  ['/book-meeting', 'Book a Meeting with Hussain Awan | Hussain Web Solutions', 'Book a meeting with Hussain Awan for WordPress, WooCommerce, Shopify or AI automation work. Choose your date, time and timezone.'],
  ['/privacy-policy', 'Privacy Policy | Hussain Web Solutions', 'How Hussain Web Solutions handles contact form and portfolio assistant information.'],
  ['/terms', 'Terms & Conditions | Hussain Web Solutions', 'Terms for using the Hussain Web Solutions website and agreeing web development services.'],
];

// Project ids parsed from source (the data module imports images, so it cannot be imported directly in Node).
const projectsSource = readFileSync(join(root, 'src/data/projects.js'), 'utf-8');
const projectIds = [...projectsSource.matchAll(/id:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
for (const id of projectIds) {
  const name = id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const block = projectsSource.slice(projectsSource.indexOf(`id: "${id}"`));
  const metaTitle = block.match(/metaTitle:\s*"([^"]*)"/)?.[1];
  const metaDescription = block.match(/metaDescription:\s*"([^"]*)"/)?.[1];
  routes.push([`/work/${id}`, metaTitle || `${name} | Hussain Awan Portfolio | Hussain Web Solutions`, metaDescription || `View the ${name} project by Hussain Awan. Professional web development by Hussain Web Solutions.`]);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

let count = 0;
for (const [path, title, description] of routes) {
  const appHtml = render(path);
  const canonical = path === '/' ? `${SITE}/` : `${SITE}${path}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${esc(title)}" />`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  // Replace the static fallback inside #root with the fully rendered page.
  const rootStart = html.indexOf('<div id="root">');
  const bodyEnd = html.indexOf('</body>', rootStart);
  if (rootStart === -1 || bodyEnd === -1) throw new Error('Template markers not found for ' + path);
  html = html.slice(0, rootStart) + `<div id="root">${appHtml}</div>\n  ` + html.slice(bodyEnd);
  const outPath = path === '/' ? join(root, 'dist/index.html') : join(root, 'dist', path.slice(1), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  count++;
  console.log('prerendered', path, `${Math.round(html.length / 1024)} KB`);
}
console.log(`Done: ${count} routes prerendered.`);
