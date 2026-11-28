// Layout check: measure the poster's overflow and each section's bottom edge.
import { chromium } from '/home/hatch/.npm/_npx/fd3bca3c548369c0/node_modules/playwright-core/index.mjs';
import { resolve } from 'node:path';

const browser = await chromium.launch({ args: ['--no-sandbox', '--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + resolve(process.argv[2]), { waitUntil: 'load' });
await page.waitForTimeout(300);
const m = await page.evaluate(() => {
  const pageEl = document.querySelector('.page');
  const out = { pageScrollHeight: pageEl.scrollHeight, pageClientHeight: pageEl.clientHeight, sections: {} };
  for (const sel of ['.mast', '.timeline', '.numbers', '.regions', '.heroes', '.grid5', '.bottom']) {
    const els = [...document.querySelectorAll(sel)];
    out.sections[sel] = els.map(e => Math.round(e.getBoundingClientRect().bottom));
  }
  // deepest element bottom inside .page
  let max = 0; let maxSel = '';
  document.querySelectorAll('.page *').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.bottom > max && r.height > 0) { max = Math.round(r.bottom); maxSel = e.tagName + '.' + (e.className.baseVal !== undefined ? 'svg' : String(e.className).split(' ')[0]); }
  });
  out.maxBottom = max; out.maxSel = maxSel;
  out.bodyScrollWidth = document.body.scrollWidth;
  return out;
});
console.log(JSON.stringify(m, null, 2));
await browser.close();
