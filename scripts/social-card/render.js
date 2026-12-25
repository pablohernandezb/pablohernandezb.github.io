// Renders scripts/social-card/card.html to the link preview images shown by
// X, WhatsApp, Telegram, LinkedIn...:
//
//   public/images/social-card-en.jpg   used by public/index.html
//   public/images/social-card-es.jpg   used by the /es pages (see
//                                      scripts/build-language-pages.js)
//
//   npm run social-card          -> both languages
//   npm run social-card -- es    -> only Spanish (or en)
//
// Uses your installed Chrome. Set CHROME_PATH if it isn't found. Needs an
// internet connection for the fonts and d3.
//
// Apps cache previews: after changing the image, rename the file (and update
// public/index.html) so they fetch the new one.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer');

const CHROME_PATHS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const LANGUAGES = ['en', 'es'];
const requested = process.argv[2];
if (requested && !LANGUAGES.includes(requested)) {
  console.error(`Unknown language "${requested}". Use one of: ${LANGUAGES.join(', ')}.`);
  process.exit(1);
}
const languages = requested ? [requested] : LANGUAGES;
const template = path.join(__dirname, 'card.html');
const outputFor = (lang) => path.join(__dirname, '..', '..', 'public', 'images', `social-card-${lang}.jpg`);

const render = async () => {
  const executablePath = CHROME_PATHS.find((p) => fs.existsSync(p));
  if (!executablePath) {
    throw new Error('Chrome not found. Set CHROME_PATH to your Chrome or Chromium executable.');
  }

  const browser = await puppeteer.launch({ executablePath });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    // One language at a time: the page draws itself once per load.
    // eslint-disable-next-line no-restricted-syntax
    for (const lang of languages) {
      const output = outputFor(lang);
      /* eslint-disable no-await-in-loop */
      await page.goto(`${pathToFileURL(template).href}?lang=${lang}`, { waitUntil: 'networkidle0' });
      await page.waitForSelector('body[data-ready="true"]');
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await page.screenshot({ path: output, type: 'jpeg', quality: 90 });
      /* eslint-enable no-await-in-loop */
      const kb = Math.round(fs.statSync(output).size / 1024);
      console.info(`Wrote ${path.relative(process.cwd(), output)} (${kb} KB)`);
    }
  } finally {
    await browser.close();
  }
};

render().catch((err) => {
  console.error(err);
  process.exit(1);
});
