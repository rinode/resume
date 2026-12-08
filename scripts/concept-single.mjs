import { build } from 'vite';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const target = process.argv[2] ?? 'concept-single.html';
const [lang, letter] = process.argv.slice(3);
const outDir = await mkdtemp(join(tmpdir(), 'concept-'));

await build({ logLevel: 'warn', build: { outDir, assetsInlineLimit: Infinity, cssCodeSplit: false, modulePreload: false, rollupOptions: { input: 'concept.html' } } });

let html = await readFile(join(outDir, 'concept.html'), 'utf8');
const read = (path) => readFile(join(outDir, path), 'utf8');
for (const [tag, src] of [...html.matchAll(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/g)]) {
  const js = await read(src);
  html = html.replace(tag, () => `<script type="module">${js.replaceAll('</script', '<\\/script')}</script>`);
}
for (const [tag, href] of [...html.matchAll(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/g)]) {
  const css = await read(href);
  html = html.replace(tag, () => `<style>${css}</style>`);
}
if (lang) html = html.replace('<html lang="en">', `<html lang="${lang}" data-lang="${lang}"${letter ? ` data-letter="${letter}"` : ''}>`);
await writeFile(target, html);
console.log(target, html.length);
