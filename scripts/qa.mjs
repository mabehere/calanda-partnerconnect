// npm run qa → prüft alle Seiten der Druckansicht (Endzustände, Backups je Stufe) und die Chrome:
// Kontrast jeder Text/Hintergrund-Kombination, Schrift ≥ 11 px, kein Überlauf, keine Hex-Farben in src/.
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {preview} from 'vite';
import {chromium} from '@playwright/test';

let failures = 0;
const fail = msg => { failures++; console.log('  ✗ ' + msg); };

// 1. Keine Hex-Farben in src/
const files = dir => readdirSync(dir).flatMap(f => statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]);
const hex = files('src').filter(f => /\.(tsx?|css)$/.test(f)).flatMap(f =>
  readFileSync(f, 'utf8').split('\n').map((l, i) => [f, i + 1, l]).filter(([, , l]) => /(^|[^&\w/-])#[0-9a-fA-F]{3,8}\b/.test(l.replace(/#(scene|backup)-\d+/g, ''))));
console.log(`Hex-Farben in src/: ${hex.length}`);
hex.forEach(([f, n, l]) => fail(`${f}:${n} ${l.trim()}`));

const server = await preview({preview: {host: '127.0.0.1', port: 4176, strictPort: true}});
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}, reducedMotion: 'reduce'});
  await page.goto(`${url}?print=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  const font = await page.evaluate(() => getComputedStyle(document.querySelector('.body') ?? document.body).fontFamily);
  console.log(`Schrift (aufgelöst aus): ${font}`);
  const res = await page.evaluate(() => {
    const parse = c => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]; return {r: m[0], g: m[1], b: m[2], a: m.length > 3 ? m[3] : 1}; };
    const lum = ({r, g, b}) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const blend = (fg, bg) => ({r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1});
    const bgOf = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0) { stack.push(c); if (c.a >= 1) break; } } return stack.reverse().reduce((acc, c) => blend(c, acc), {r: 255, g: 255, b: 255, a: 1}); };
    const pages = [];
    for (const pg of document.querySelectorAll('.print-page')) {
      const pr = pg.getBoundingClientRect();
      const out = {id: pg.dataset.scene, small: [], overflow: [], contrast: [], pairs: new Set(), minRatio: 99};
      for (const el of pg.querySelectorAll('*')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[aria-hidden="true"], svg')) continue;
        const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        const r = el.getBoundingClientRect();
        if (r.width && r.height && !el.closest('.s22-img') && (r.bottom > pr.bottom - 24 + 1 || r.right > pr.right - 80 + 1 || r.left < pr.left + 80 - 1 - (el.closest('.s01-art') ? 9999 : 0))) {
          if (!el.matches('.scene-pad, .stage, .scene') && !el.closest('.s01-art')) out.overflow.push(`${el.tagName}.${el.className}`);
        }
        if (!hasText) continue;
        const size = parseFloat(cs.fontSize);
        if (size < 11) out.small.push(`${size}px ${el.className}`);
        if (el.closest('button:disabled')) continue;
        let fg = parse(cs.color); const bg = bgOf(el); fg = blend(fg, bg);
        const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const large = size >= 18 || (size >= 14 && Number(cs.fontWeight) >= 700 && size >= 18.66);
        const need = large ? 3 : 4.5;
        out.minRatio = Math.min(out.minRatio, ratio);
        out.pairs.add(`${cs.color} on ${JSON.stringify(bg)} ≥ ${ratio.toFixed(1)}`);
        if (ratio < need) out.contrast.push(`${ratio.toFixed(2)} < ${need} «${el.textContent.trim().slice(0, 40)}» ${size}px`);
      }
      out.pairs = out.pairs.size;
      out.overflow = [...new Set(out.overflow)].slice(0, 5);
      out.small = [...new Set(out.small)];
      out.contrast = [...new Set(out.contrast)].slice(0, 8);
      pages.push(out);
    }
    return pages;
  });
  console.log(`Seiten geprüft: ${res.length}`);
  let min = 99;
  for (const p of res) {
    min = Math.min(min, p.minRatio);
    if (p.small.length) fail(`${p.id}: Schrift < 11 px: ${p.small.join(', ')}`);
    if (p.overflow.length) fail(`${p.id}: Überlauf: ${p.overflow.join(', ')}`);
    p.contrast.forEach(c => fail(`${p.id}: Kontrast ${c}`));
  }
  console.log(`Tiefster Kontrast auf allen Seiten: ${min.toFixed(2)}:1`);

  // Chrome bei den drei Zielauflösungen: kein Scrollen, Bühne im Seitenverhältnis 16:9
  for (const [w, h] of [[1920, 1080], [1366, 768], [1280, 800]]) {
    await page.setViewportSize({width: w, height: h});
    for (const hash of ['#scene-1', '#scene-18/2', '#backup-8']) {
      await page.goto(`${url}${hash}`);
      await page.waitForTimeout(150);
      const r = await page.evaluate(() => {
        const st = document.querySelector('.stage').getBoundingClientRect();
        return {scroll: document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight, ratio: st.width / st.height, w: Math.round(st.width)};
      });
      if (r.scroll || Math.abs(r.ratio - 16 / 9) > 0.01) fail(`${w}×${h} ${hash}: scroll=${r.scroll} ratio=${r.ratio.toFixed(3)}`);
    }
    console.log(`Chrome ${w}×${h}: ok`);
  }
} finally {
  await browser.close();
  await new Promise(r => server.httpServer.close(r));
}
console.log(failures ? `\n${failures} Befunde` : '\nAlle QA-Prüfungen bestanden.');
process.exit(failures ? 1 : 0);
