import puppeteer from 'puppeteer';

const base = process.argv[2] ?? 'http://localhost:5179/concept.html';
const out = process.argv[3] ?? '.';

const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });

async function pdf(query, path, pageRanges) {
  const page = await browser.newPage();
  await page.goto(`${base}?${query}`, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  await page.emulateMediaType('print');
  await new Promise((r) => setTimeout(r, 500));
  await page.pdf({ path: `${out}/${path}`, preferCSSPageSize: true, printBackground: true, pageRanges });
  await page.close();
}

await pdf('lang=nl', 'Marino van Meurs - CV.pdf');
for (const [letter, role] of [['devops', 'DevOps Engineer'], ['platform', 'Platform Engineer']]) {
  await pdf(`lang=nl&letter=${letter}`, `Marino van Meurs - ${role}.pdf`);
  await pdf(`lang=nl&letter=${letter}`, `Marino van Meurs - Motivatiebrief ${role}.pdf`, '1');
}
await browser.close();
