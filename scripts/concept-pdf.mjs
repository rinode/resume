import puppeteer from 'puppeteer';

const base = process.argv[2] ?? 'http://localhost:5179/concept.html';
const out = process.argv[3] ?? '.';

const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const [letter, file] of [['devops', 'DevOps Engineer'], ['platform', 'Platform Engineer']]) {
  const page = await browser.newPage();
  await page.goto(`${base}?lang=nl&letter=${letter}`, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  await page.emulateMediaType('print');
  await new Promise((r) => setTimeout(r, 500));
  await page.pdf({ path: `${out}/Marino van Meurs - ${file}.pdf`, preferCSSPageSize: true, printBackground: true });
  await page.close();
}
await browser.close();
