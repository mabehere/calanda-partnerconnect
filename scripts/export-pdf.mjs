// npm run export:pdf → public/Caleira_PartnerConnect_Pitch.pdf (und dist/, falls gebaut)
// Rendert die Druckansicht (?print=1) des gebauten Projekts mit Playwright/Chromium, 1920 × 1080 je Seite.
import {copyFileSync, existsSync, mkdirSync} from 'node:fs';
import {preview} from 'vite';
import {chromium} from '@playwright/test';

const OUT = 'public/Caleira_PartnerConnect_Pitch.pdf';
const server = await preview({preview: {host: '127.0.0.1', port: 4174, strictPort: true}});
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}, reducedMotion: 'reduce'});
  await page.goto(`${url}?print=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete));
  const pages = await page.locator('.print-page').count();
  mkdirSync('public', {recursive: true});
  await page.pdf({path: OUT, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true});
  if (existsSync('dist')) copyFileSync(OUT, 'dist/Caleira_PartnerConnect_Pitch.pdf');
  console.log(`${OUT}: ${pages} Seiten`);
} finally {
  await browser.close();
  await new Promise(r => server.httpServer.close(r));
}
