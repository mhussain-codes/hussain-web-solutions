// Build-time prerender: renders every public route to static HTML in dist/
// so search engines and AI crawlers that do not run JavaScript see full content.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { render } = await import(join(root, 'dist-server/entry-server.js'));
const template = readFileSync(join(root, 'dist/index.html'), 'utf-8');
const SITE = 'https://hussain-web-solutions.vercel.app';

const routes = [
  ['/', 'WordPress, Shopify, n8n & SaaS | Hussain Web Solutions', 'Hussain Web Solutions builds WordPress, Shopify, web, SaaS and n8n automation work for small businesses and agencies. DM WEBSITE to start.'],
  ['/work', 'Selected Web Development Work | Hussain Web Solutions', 'Selected work: AT Brand, CherryFlows, GarbTogs Industry, Rainbow Factory, Unique Match Maker, CopyPaste Chat, TimeCraft Shopify demo and Aleeza demo.'],
  ['/services', 'WordPress, Shopify & SaaS Services | Hussain Web Solutions', 'WordPress development, Shopify development, web development, SaaS development and n8n automation services for small businesses and agencies.'],
  ['/markets', 'Web Agency for Global Markets | Hussain Web Solutions', 'Hussain Web Solutions serves Pakistan, UAE, Saudi Arabia, UK, USA, Canada, Australia and Europe with WordPress, Shopify, SaaS and n8n work.'],
  ['/about', 'About M Hussain Masood | Hussain Web Solutions', 'About founder M Hussain Masood and Hussain Web Solutions: WordPress, Shopify, web development, SaaS development and n8n automation.'],
  ['/faq', 'Frequently Asked Questions | Hussain Web Solutions', 'Direct answers from Hussain Web Solutions: Shopify or WooCommerce, white-label agency work, pricing, timelines, ownership, COD payments and AI automation.'],
  ['/contact', 'Start a Project | Hussain Web Solutions', 'Message WEBSITE with your goal for WordPress, Shopify, web development, SaaS development or n8n automation work.'],
  ['/book-meeting', 'Book a Meeting | Hussain Web Solutions', 'Book a meeting with M Hussain Masood for WordPress, Shopify, web development, SaaS development or n8n automation work.'],
  ['/privacy-policy', 'Privacy Policy | Hussain Web Solutions', 'How Hussain Web Solutions handles contact form and portfolio assistant information.'],
  ['/terms', 'Terms & Conditions | Hussain Web Solutions', 'Terms for using the Hussain Web Solutions website and agreeing web development services.'],
];

// Per-project share image (public path + real pixel size) so social and AI
// crawlers that read static HTML get the project screenshot, not the generic
// agency OG image. Keep sizes honest when screenshots are replaced.
const PROJECT_OG = {
  'at-brand': ['/images/at-brand-20261216.webp', 772, 482],
  'cherryflows': ['/images/cherryflows-20261216.webp', 997, 623],
  'rainbow-factory': ['/images/rainbow-factory-20261216.webp', 1200, 750],
  'unique-match-maker': ['/images/unique-match-maker-20261216.webp', 892, 557],
  'copypaste-chat': ['/images/copypaste-chat-20261216.webp', 1200, 750],
  'timecraft-shopify-theme': ['/images/timecraft-20261216.webp', 1200, 750],
  'aleeza-designer-demo': ['/images/aleeza-designer-demo-20261216.webp', 882, 551],
  'garbtogs-industry': ['/images/garbtogs-industry-custom-apparel-manufacturer-website-sialkot.webp', 1200, 750],
};

// Project ids parsed from source (the data module imports images, so it cannot be imported directly in Node).
const projectsSource = readFileSync(join(root, 'src/data/projects.js'), 'utf-8');
const projectIds = [...projectsSource.matchAll(/id:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
for (const id of projectIds) {
  const name = id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const block = projectsSource.slice(projectsSource.search(new RegExp(`id:\\s*"${id}"`)));
  const metaTitle = block.match(/metaTitle:\s*"([^"]*)"/)?.[1];
  const metaDescription = block.match(/metaDescription:\s*"([^"]*)"/)?.[1];
  routes.push([`/work/${id}`, metaTitle || `${name} | M Hussain Masood Portfolio | Hussain Web Solutions`, metaDescription || `View the ${name} project by M Hussain Masood. Professional web development by Hussain Web Solutions.`, PROJECT_OG[id]]);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Service detail ids and metadata parsed from source the same way.
const servicesSource = readFileSync(join(root, 'src/data/serviceDetails.js'), 'utf-8');
const serviceIds = [...servicesSource.matchAll(/id:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
for (const id of serviceIds) {
  const block = servicesSource.slice(servicesSource.search(new RegExp(`id:\\s*"${id}"`)));
  const metaTitle = block.match(/metaTitle:\s*"([^"]*)"/)?.[1];
  const metaDescription = block.match(/metaDescription:\s*"([^"]*)"/)?.[1];
  if (!metaTitle || !metaDescription) throw new Error('Missing meta for service ' + id);
  routes.push([`/services/${id}`, metaTitle, metaDescription]);
}

let blogsSource = readFileSync(join(root, 'src/data/blogs.js'), 'utf-8');
const postsDir = join(root, 'src/data/blogPosts');
if (existsSync(postsDir)) for (const f of readdirSync(postsDir)) blogsSource += '\n' + readFileSync(join(postsDir, f), 'utf-8');
const blogSlugs = [...blogsSource.matchAll(/"slug":\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
routes.push(['/blog', 'Blog | Hussain Web Solutions', 'Practical guides for online store owners: cash on delivery profit, Shopify, WooCommerce, WordPress, n8n automation and SaaS, explained in simple words.']);
for (const slug of blogSlugs) {
  const block = blogsSource.slice(blogsSource.search(new RegExp(`"slug":\\s*"${slug}"`)));
  const seoTitle = block.match(/"seoTitle":\s*"([^"]*)"/)?.[1];
  const description = block.match(/"description":\s*"([^"]*)"/)?.[1];
  const image = block.match(/"image":\s*"([^"]*)"/)?.[1];
  routes.push([`/blog/${slug}`, `${seoTitle} | Hussain Web Solutions`, description, image ? [image, 1600, 900] : undefined]);
}

let count = 0;
for (const [path, title, description, ogImage] of routes) {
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
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`)
    .replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${path === '/' ? 'profile' : 'website'}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(title)}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${esc(title)}" />`);
  if (ogImage) {
    const [imgPath, imgW, imgH] = ogImage;
    html = html
      .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${SITE}${imgPath}" />`)
      .replace(/<meta property="og:image:width" content="[^"]*" \/>/, `<meta property="og:image:width" content="${imgW}" />`)
      .replace(/<meta property="og:image:height" content="[^"]*" \/>/, `<meta property="og:image:height" content="${imgH}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${SITE}${imgPath}" />`);
  }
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
