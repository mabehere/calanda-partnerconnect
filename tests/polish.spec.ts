import {expect, test, type Page} from '@playwright/test';
import {MAIN_SCENES, BACKUP_SCENES, PROTOTYPE_URL, s04} from '../src/content/scenes.de';

const scenes = [...MAIN_SCENES, ...BACKUP_SCENES];
async function open(page: Page, id: string, step = 1) {
  await page.goto('/#' + id + (step > 1 ? '/' + step : ''));
  await expect(page.locator('.scene')).toHaveAttribute('data-scene', id);
  if (step > 1) await expect(page.locator('.step-info')).toContainText('Schritt ' + step + ' /');
}

test('Alle Schritte einschliesslich B1–B9 passen auf die drei Bühnen', async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [width, height] of [[1920,1080],[1366,768],[1280,800]]) {
    await page.setViewportSize({width,height});
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    for (const s of scenes) {
      for (let n = 1; n <= s.steps.length; n++) {
        await open(page, s.id, n);
        const issues = await page.evaluate(() => {
          const stage = document.querySelector('.stage')!.getBoundingClientRect();
          const result: string[] = [];
          if (document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight ||
              stage.left < -1 || stage.top < -1 || stage.right > innerWidth + 1 || stage.bottom > innerHeight + 1) result.push('viewport');
          for (const el of document.querySelectorAll<HTMLElement>('.scene *')) {
            if (el.closest('[aria-hidden=true],svg') || !el.clientWidth) continue;
            const box = el.getBoundingClientRect();
            if (box.top < stage.top - 1 || box.bottom > stage.bottom + 1 || box.left < stage.left - 1 || box.right > stage.right + 1 ||
                (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'visible')) result.push(el.className + ' ' + (el.scrollWidth - el.clientWidth));
          }
          const walker = document.createTreeWalker(document.querySelector('.scene')!, NodeFilter.SHOW_TEXT);
          const range = document.createRange();
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (!node.textContent?.trim() || node.parentElement?.closest('[aria-hidden=true]')) continue;
            range.selectNodeContents(node);
            for (const rect of range.getClientRects()) {
              if (rect.left < stage.left - 1 || rect.right > stage.right + 1 ||
                  rect.top < stage.top - 1 || rect.bottom > stage.bottom + 1) result.push(node.textContent);
            }
          }
          return result;
        });
        if (issues.length) errors.push(width + ' ' + s.id + '/' + n + ' ' + issues.join(', '));
      }
    }
  }
  expect(errors).toEqual([]);
});

test('Alle Schubladen, Freigaben, Risiken, Systemzeilen und Umschalter', async ({page}) => {
  for (const s of scenes) {
    await open(page, s.id, s.steps.length);
    for (const trigger of await page.locator('.drawer-trigger,.s19-month').all()) {
      await trigger.click();
      const panel = page.getByRole('dialog');
      await expect(panel).toBeVisible();
      await expect(panel.locator('li,.s19-detail').first()).toBeVisible();
      await page.keyboard.press('Shift+Tab');
      expect(await panel.evaluate(el => el.contains(document.activeElement))).toBe(true);
      await page.keyboard.press('Escape');
      await expect(trigger).toBeFocused();
    }
    for (const control of await page.locator('.seg-btn,.b2-stage,.s17-item').all()) {
      await control.click();
      await expect(control).toHaveClass(/is-on/);
    }
  }
  await open(page, 'scene-21');
  for (const risk of await page.locator('.s21-card').all()) {
    await risk.click();
    await expect(risk).toHaveAttribute('aria-expanded','true');
  }
});

test('Journey-Sprünge, Kapitel, Quellen und separate CRM-Demos', async ({page}) => {
  for (const [i,m] of s04.body.moments.entries()) {
    await open(page, 'scene-4', 5);
    await page.locator('.s04-moment').nth(i).click();
    await expect(page).toHaveURL('/' + m.href);
  }
  for (const rail of await page.locator('.rail-item').all()) {
    await rail.click();
    await expect(rail).toHaveAttribute('aria-current','true');
  }
  await page.getByText('Kapitelübersicht',{exact:true}).click();
  await expect(page.locator('.overview-card')).toHaveCount(22);
  await page.locator('.overview-card').last().click();
  await expect(page).toHaveURL('/#scene-22');
  await page.getByText('Quellen & Backup',{exact:true}).click();
  await expect(page.locator('.backup-list button')).toHaveCount(9);
  const pdf = await page.locator('a[download]').getAttribute('href');
  expect((await page.request.get(pdf!)).ok()).toBe(true);
  await page.keyboard.press('Escape');
  for (const n of [7,9,12,15]) {
    await open(page, 'scene-' + n);
    const popup = page.waitForEvent('popup');
    await page.locator('.demo-foot a').click();
    const crm = await popup;
    await expect(crm).toHaveURL(url => url.origin === new URL(page.url()).origin && url.pathname === PROTOTYPE_URL);
    await expect(crm.locator('body')).not.toBeEmpty();
    await crm.close();
    await expect(page.locator('iframe')).toHaveCount(0);
  }
});

test('Motion, Systempräferenz, schnelle Wechsel und Vollbild', async ({page}) => {
  await open(page, 'scene-1');
  await expect(page.locator('.app')).toHaveClass(/reduced/);
  await page.getByText('Motion aus').click();
  await page.keyboard.press('End');
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-scene="scene-2"]')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.s02-kpi.is-current')).toContainText('4 AT');
  await page.getByText('Motion an').click();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(page.locator('.app')).not.toHaveClass(/reduced/);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('.app')).toHaveClass(/reduced/);
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.keyboard.press('f');
  await expect(page.locator('.app')).toHaveClass(/is-full/);
  await page.keyboard.press('f');
  await expect(page.locator('.app')).not.toHaveClass(/is-full/);
});

test.describe('Touch', () => {
  test.use({hasTouch:true});
  test('Weiter und zurück per Touch', async ({page}) => {
    await open(page, 'scene-1');
    await page.getByRole('button',{name:'Weiter'}).tap();
    await expect(page).toHaveURL('/#scene-2');
    await page.getByRole('button',{name:'Zurück',exact:true}).tap();
    await expect(page).toHaveURL('/#scene-1');
  });
});

test('Presenter über Notizen öffnen, Timer steuern und Fokus zurückgeben', async ({page}) => {
  await open(page, 'scene-1');
  const trigger = page.getByRole('button',{name:'Sprechernotizen'});
  await trigger.click();
  const popup = page.waitForEvent('popup');
  await page.getByText('Separates Presenter-Fenster').click();
  const presenter = await popup;
  await presenter.getByLabel('Timer starten').click();
  await expect(page.locator('.timer .kpi')).not.toHaveText('00:00');
  await presenter.getByLabel('Timer anhalten').click();
  await expect(page.getByLabel('Timer starten')).toBeVisible();
  await presenter.getByLabel('Timer zurücksetzen').click();
  await expect(page.locator('.timer .kpi')).toHaveText('00:00');
  await presenter.close();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('Interne Nachweise und Annahmen führen zum hinterlegten Ziel', async ({page}) => {
  for (const s of scenes) {
    await open(page, s.id, s.steps.length);
    const links = page.locator('.scene a[href^="#"]');
    for (const [index, href] of (await links.evaluateAll(nodes => nodes.map(n => n.getAttribute('href')!))).entries()) {
      await links.nth(index).click();
      await expect(page).toHaveURL('/' + href);
      await open(page, s.id, s.steps.length);
    }
  }
});

test('Zielbalken entsprechen den Stunden- und Prozentvergleichen', async ({page}) => {
  for (const [scene, ratio] of [[10, 38 / 96], [13, 17 / 35]]) {
    await open(page, 'scene-' + scene, 3);
    const [before, after] = await page.locator('.psg-goal .comparison > span').evaluateAll(
      bars => bars.map(bar => bar.getBoundingClientRect().width)
    );
    expect(after / before).toBeCloseTo(ratio, 3);
    if (scene === 13) await expect(page.locator('.psg-value a')).toHaveAttribute('href', '#backup-7');
  }
});

test('Rückwärts bleiben Endwerte stabil und vorab geöffnete Risiken folgen dem Schritt', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await open(page, 'scene-3');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.scene')).toHaveAttribute('data-scene','scene-2');
  expect(await page.locator('.s02-kpi .kpi-value').allTextContents()).toEqual(['4 AT','96 h','35 %']);
  await open(page, 'scene-21', 2);
  await page.locator('.s21-card').last().click();
  await expect(page.locator('.s21-card.is-open')).toHaveCount(3);
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.s21-card.is-open')).toHaveCount(1);
});
