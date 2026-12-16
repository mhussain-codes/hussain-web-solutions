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
  ['/', 'WordPress & Shopify Developer | WooCommerce, SaaS & AI Automation | Hussain Web Solutions', 'Founder-led Hussain Web Solutions builds WordPress, Shopify and WooCommerce websites, SaaS management systems, dashboards and AI automation for small businesses and white-label agency partners.'],
  ['/work', 'Selected Work | WordPress Shopify SaaS Projects | Hussain Web Solutions', 'Selected work: TimeCraft Shopify demo theme, AT Brand, CherryFlows, Unique Match Maker, Rainbow Factory, CopyPaste Chat and Aleeza demo.'],
  ['/services', 'WordPress Shopify WooCommerce SaaS AI Automation Services | Hussain Web Solutions', 'WordPress, WooCommerce, Shopify, SaaS management systems, React dashboards, WhatsApp and n8n AI automation for small businesses and agencies.'],
  ['/markets', 'Web Development Agency for Pakistan UAE Saudi UK USA Canada Australia Europe | Hussain Web Solutions', 'Hussain Web Solutions delivers WordPress, Shopify, WooCommerce, custom web applications and AI automation remotely for businesses in Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe.'],
  ['/about', 'About Hussain Web Solutions | Founder, WordPress & Shopify Developer', 'About founder M Hussain Masood and Hussain Web Solutions: WordPress, Shopify, WooCommerce, SaaS dashboards and AI automation.'],
  ['/faq', 'Frequently Asked Questions | Hussain Web Solutions', 'Common questions about working with Hussain Web Solutions: web development, Shopify and WordPress timelines, pricing, AI automation and support.'],
  ['/contact', 'Contact Hussain Web Solutions | DM WEBSITE', 'DM WEBSITE with your goal and platform for WordPress, Shopify, WooCommerce, SaaS or AI automation work.'],
  ['/book-meeting', 'Book a Meeting with M Hussain Masood | Hussain Web Solutions', 'Book a meeting with M Hussain Masood for WordPress, WooCommerce, Shopify or AI automation work. Choose your date, time and timezone.'],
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
  routes.push([`/work/${id}`, metaTitle || `${name} | M Hussain Masood Portfolio | Hussain Web Solutions`, metaDescription || `View the ${name} project by M Hussain Masood. Professional web development by Hussain Web Solutions.`]);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Service detail ids and metadata parsed from source the same way.
const servicesSource = readFileSync(join(root, 'src/data/serviceDetails.js'), 'utf-8');
const serviceIds = [...servicesSource.matchAll(/id:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
for (const id of serviceIds) {
  const block = servicesSource.slice(servicesSource.indexOf(`id: "${id}"`));
  const metaTitle = block.match(/metaTitle:\s*"([^"]*)"/)?.[1];
  const metaDescription = block.match(/metaDescription:\s*"([^"]*)"/)?.[1];
  if (!metaTitle || !metaDescription) throw new Error('Missing meta for service ' + id);
  routes.push([`/services/${id}`, metaTitle, metaDescription]);
}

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
