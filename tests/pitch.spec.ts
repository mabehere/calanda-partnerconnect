import {expect, test, type Page} from '@playwright/test';

const hash = (p: Page) => p.evaluate(() => location.hash);

async function walk(p: Page, key: string) {
  const seen: string[] = [];
  for (let i = 0; i < 200; i++) {
    const before = await hash(p);
    seen.push(before);
    await p.keyboard.press(key);
    await p.waitForTimeout(20);
    if ((await hash(p)) === before) break;
  }
  return seen;
}

test('Tastatur: alle 22 Szenen, danach der Anhang, vorwärts und rückwärts', async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#scene-1');
  const forward = await walk(page, 'ArrowRight');
  expect(await hash(page)).toBe('#backup-9');
  for (let n = 1; n <= 22; n++) expect(forward.some(h => h === `#scene-${n}` || h.startsWith(`#scene-${n}/`))).toBe(true);
  // Nach der letzten Hauptszene geht «Weiter» direkt in den Anhang.
  expect(forward[forward.indexOf('#scene-22/3') + 1]).toBe('#backup-1');
  const back = await walk(page, 'ArrowLeft');
  expect(await hash(page)).toBe('#scene-1');
  expect(back.length).toBe(forward.length);
  expect([...back].reverse()).toEqual(forward);
  expect(errors).toEqual([]);
});

test('Tasten Home, End, PageDown, Space; Reload behält den Schritt', async ({page}) => {
  await page.goto('/#scene-6/3');
  await page.reload();
  expect(await hash(page)).toBe('#scene-6/3');
  await page.keyboard.press('End');
  expect(await hash(page)).toBe('#scene-22/3');
  await page.keyboard.press('Home');
  expect(await hash(page)).toBe('#scene-1');
  await page.keyboard.press('PageDown');
  await page.keyboard.press(' ');
  expect(await hash(page)).toBe('#scene-2/2');
});

test('Klicks in der Szene navigieren nie; Esc verlässt Eingaben und schliesst Schubladen', async ({page}) => {
  await page.goto('/#scene-16');
  await page.getByRole('radio', {name: 'Mit KI (Pilot)'}).click();
  expect(await hash(page)).toBe('#scene-16');
  await page.goto('/#scene-18/2');
  const range = page.locator('.calc input[type=range]');
  await range.focus();
  await page.keyboard.press('ArrowRight');
  expect(await hash(page)).toBe('#scene-18/2');
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('BODY');
  await page.goto('/#scene-6/8');
  const trigger = page.getByRole('button', {name: 'Daten und Systeme'});
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  expect(await hash(page)).toBe('#scene-6/8');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('Nutzenrechner: Werte aus dem Deck, Eingaben, Reset', async ({page}) => {
  await page.goto('/#scene-18/2');
  const out = page.locator('.calc-out');
  await expect(out).toContainText('17 % · 34 Fälle');
  await expect(out).toContainText('CHF 1’230 / Monat');
  await expect(out).toContainText('CHF 1’450 / Jahr');
  await page.locator('.calc .seg-btn', {hasText: '10 Min.'}).click();
  await expect(out).toContainText('CHF 1’060 / Monat');
  await page.locator('.calc .seg-btn', {hasText: '0 Min.'}).first().click();
  await expect(out).toContainText('CHF 1’400 / Monat');
  await page.getByRole('button', {name: 'Weniger'}).click();
  await expect(out).toContainText('CHF 2’900 / Jahr');
  await page.getByRole('button', {name: 'Reset'}).click();
  await expect(out).toContainText('CHF 1’230 / Monat');
  await expect(page.locator('.calc')).toContainText('Kapazitätswert, keine Kostensenkung.');
});

test('Presenter-Fenster bleibt synchron (Szene, Schritt, Zeit 30:00)', async ({context, page}) => {
  await page.goto('/#scene-1');
  const presenter = await context.newPage();
  await presenter.goto('/?presenter=1');
  await expect(presenter.locator('.presenter')).toContainText('Verbleibend 30:00');
  await expect(presenter.locator('.note-body')).toContainText('Szene 01 ');
  await page.keyboard.press('ArrowRight');
  await expect(presenter.locator('.note-body')).toContainText('Szene 02 ');
  await page.keyboard.press('ArrowRight');
  await expect(presenter.locator('.note-body')).toContainText('Schritt 2 / 5');
  await presenter.keyboard.press('ArrowRight');
  await expect.poll(() => hash(page)).toBe('#scene-2/3');
  await presenter.getByRole('button', {name: 'Weiter'}).click();
  await expect.poll(() => hash(page)).toBe('#scene-2/4');
  await page.keyboard.press('ArrowLeft');
  await expect(presenter.locator('.note-body')).toContainText('Schritt 3 / 5');
});

test('Backup über «Quellen & Backup» und zurück; Overlays ändern die Szene nicht', async ({page}) => {
  await page.goto('/#scene-6/8');
  await page.getByRole('button', {name: 'Quellen & Backup'}).click();
  await page.keyboard.press('ArrowRight');
  expect(await hash(page)).toBe('#scene-6/8');
  await page.getByRole('dialog').getByText('B6', {exact: false}).first().click();
  expect(await hash(page)).toBe('#backup-6');
  await page.getByRole('button', {name: /Zurück zu Szene 06/}).click();
  expect(await hash(page)).toBe('#scene-6/8');
});

test('Offline: keine Anfragen ausser an den lokalen Server', async ({page}) => {
  const external: string[] = [];
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.hostname !== '127.0.0.1') { external.push(url.href); return route.abort(); }
    return route.continue();
  });
  await page.goto('/#scene-1');
  for (let i = 0; i < 80; i++) await page.keyboard.press('ArrowRight');
  for (let b = 1; b <= 9; b++) await page.goto(`/#backup-${b}`);
  await page.goto('/?presenter=1');
  expect(external).toEqual([]);
});
