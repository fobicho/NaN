import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4322';
const out = process.argv[3] ?? './shots';

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/desktop.png`, fullPage: true });
await browser.close();
console.log('ok');