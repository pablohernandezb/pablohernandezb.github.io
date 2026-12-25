// Runs after `react-scripts build` (see "build" in package.json). Writes a copy
// of build/index.html for every URL the site can be opened at, so GitHub Pages
// serves each of them directly:
//
//   /resume, /maps...            English (the site default)
//   /en, /en/resume...           English link: opens the site in English
//   /es, /es/resume...           Spanish link: opens the site in Spanish
//
// Link previews (X, WhatsApp, Telegram...) read only this static HTML, never
// the JavaScript, so the Spanish copies get Spanish preview tags. The English
// tags are in public/index.html; the Spanish ones are below. The site itself
// handles the /en and /es prefixes (applyLanguageFromPath in
// src/i18n/LanguageContext.js).
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');
const ROUTES_FILE = path.join(__dirname, '..', 'src', 'data', 'routes.js');

// Spanish preview tags, replacing the English ones from public/index.html.
const SPANISH = {
  lang: 'es',
  title: 'Pablo Hernández Borges',
  meta: {
    description:
      'Sitio web personal de Pablo Hernández Borges. Ciencia de datos | Investigación | Ingeniería de IA',
    'og:site_name': 'Pablo Hernández Borges',
    'og:title': 'Pablo Hernández Borges',
    'og:description':
      'Ciencia de datos | Investigación | Ingeniería de IA. Ingeniería de IA, ingeniería de datos a gran escala y análisis causal.',
    'og:image': 'https://pablohernandezb.dev/images/social-card-es.jpg',
    'og:image:alt':
      'Pablo Hernández Borges, Ciencia de Datos e Investigación, en el centro de un grafo de red',
    'og:locale': 'es_LA',
  },
};

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const escapeAttribute = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

// Replaces exactly one match, so a renamed or missing tag fails the build
// instead of silently shipping English previews on the Spanish pages.
const replaceOnce = (html, pattern, replacement, what) => {
  const matches = html.match(new RegExp(pattern.source, 'g')) || [];
  if (matches.length !== 1) {
    throw new Error(`Expected one ${what} in build/index.html, found ${matches.length}.`);
  }
  return html.replace(pattern, replacement);
};

const translate = (html, { lang, title, meta }) => {
  let out = replaceOnce(html, /(<html\b[^>]*\slang=")[^"]*(")/, `$1${lang}$2`, '<html lang>');
  out = replaceOnce(out, /(<title>)[^<]*(<\/title>)/, `$1${escapeAttribute(title)}$2`, '<title>');
  Object.entries(meta).forEach(([key, value]) => {
    const attribute = key.includes(':') ? 'property' : 'name';
    const pattern = new RegExp(`(<meta\\s+${attribute}="${escapeRegExp(key)}"\\s+content=")[^"]*(")`);
    out = replaceOnce(out, pattern, `$1${escapeAttribute(value)}$2`, `<meta ${attribute}="${key}">`);
  });
  return out;
};

// Route paths from src/data/routes.js, e.g. ['/about', '/resume', ...].
const readRoutes = () => {
  const source = fs.readFileSync(ROUTES_FILE, 'utf8');
  const paths = [...source.matchAll(/path:\s*'(\/[^']*)'/g)].map((m) => m[1]);
  if (!paths.length) throw new Error(`No routes found in ${ROUTES_FILE}.`);
  return paths.filter((p) => p !== '/');
};

const write = (urlPath, html) => {
  const dir = path.join(BUILD, ...urlPath.split('/').filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};

const english = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');
const spanish = translate(english, SPANISH);
const routes = readRoutes();
const pages = [];

['', ...routes].forEach((route) => {
  if (route) {
    write(route, english);
    pages.push(route);
  }
  write(`/en${route}`, english);
  write(`/es${route}`, spanish);
  pages.push(`/en${route || '/'}`, `/es${route || '/'}`);
});

console.info(`Wrote ${pages.length} pages: ${pages.join(' ')}`);
