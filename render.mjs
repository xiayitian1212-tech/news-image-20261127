// Render poster.html (1024x1024) to entry.png with Playwright headless Chromium.
// Usage: node render.mjs <poster.html> <out.png>
import { chromium } from '/home/hatch/.npm/_npx/fd3bca3c548369c0/node_modules/playwright-core/index.mjs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const [htmlPath, outPath] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--no-sandbox', '--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + resolve(htmlPath), { waitUntil: 'load' });
await page.waitForTimeout(300);
await page.screenshot({ path: outPath });
await browser.close();
console.log('wrote', outPath);
