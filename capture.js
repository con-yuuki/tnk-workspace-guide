const { chromium } = require('playwright');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'images');

const targets = [
  { url: 'https://workspace.google.com/intl/ja/gmail/', file: 'gmail_overview.png' },
  { url: 'https://workspace.google.com/intl/ja/drive/', file: 'drive_overview.png' },
  { url: 'https://workspace.google.com/intl/ja/meet/', file: 'meet_overview.png' },
  { url: 'https://workspace.google.com/intl/ja/calendar/', file: 'calendar_overview.png' },
  { url: 'https://workspace.google.com/intl/ja/sheets/', file: 'sheets_overview.png' },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ locale: 'ja-JP', viewport: { width: 1280, height: 800 } });

  for (const t of targets) {
    try {
      const page = await context.newPage();
      await page.goto(t.url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(OUTPUT_DIR, t.file), fullPage: false });
      console.log('OK:', t.file);
      await page.close();
    } catch (e) {
      console.log('FAIL:', t.file, e.message);
    }
  }
  await browser.close();
})();
