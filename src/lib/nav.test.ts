import {describe, expect, it} from 'vitest';
import {MAIN_SCENES, BACKUP_SCENES, SPEAKER_BLOCKS, TOTAL_SECONDS} from '../content/scenes.de';
import {first, hrefToPos, last, next, parseHash, plannedStart, prev, toHash, type Pos} from './nav';

describe('Navigation', () => {
  it('liest und schreibt Hash-URLs', () => {
    expect(parseHash('#scene-6/3')).toEqual({kind: 'main', index: 5, step: 2});
    expect(parseHash('#backup-2')).toEqual({kind: 'backup', index: 1, step: 0});
    expect(parseHash('')).toEqual({kind: 'main', index: 0, step: 0});
    expect(parseHash('#scene-99/99')).toEqual(last('main'));
    expect(hrefToPos('https://example.com')).toBeNull();
    expect(toHash({kind: 'main', index: 5, step: 2})).toBe('#scene-6/3');
    expect(toHash({kind: 'main', index: 0, step: 0})).toBe('#scene-1');
  });

  it('geht zuerst durch die Schritte, dann zur nächsten Szene', () => {
    let p: Pos = {kind: 'main', index: 1, step: 0};
    const steps = MAIN_SCENES[1].steps.length;
    for (let i = 1; i < steps; i++) p = next(p);
    expect(p).toEqual({kind: 'main', index: 1, step: steps - 1});
    expect(next(p)).toEqual({kind: 'main', index: 2, step: 0});
  });

  it('geht rückwärts auf den letzten Schritt der vorigen Szene', () => {
    const p = prev({kind: 'main', index: 2, step: 0});
    expect(p).toEqual({kind: 'main', index: 1, step: MAIN_SCENES[1].steps.length - 1});
    expect(prev(first('main'))).toEqual(first('main'));
  });

  it('geht nach der letzten Hauptszene direkt in den Anhang und wieder zurück', () => {
    expect(next(last('main'))).toEqual(first('backup'));
    expect(prev(first('backup'))).toEqual(last('main'));
    expect(next(last('backup'))).toEqual(last('backup'));
  });

  it('läuft vorwärts und rückwärts durch alle Schritte inkl. Anhang', () => {
    const total = [...MAIN_SCENES, ...BACKUP_SCENES].reduce((n, s) => n + s.steps.length, 0);
    let p = first('main');
    let count = 1;
    while (true) { const n = next(p); if (n === p) break; p = n; count++; }
    expect(count).toBe(total);
    while (true) { const n = prev(p); if (n === p) break; p = n; count--; }
    expect(count).toBe(1);
  });

  it('hat 21 Hauptszenen, 8 Backups und 30 Minuten', () => {
    expect(MAIN_SCENES).toHaveLength(21);
    expect(BACKUP_SCENES).toHaveLength(9);
    expect(plannedStart(MAIN_SCENES.length)).toBe(TOTAL_SECONDS);
  });

  it('Sprechblöcke: Sprecher:in und Zeiten je Block stimmen', () => {
    for (const b of SPEAKER_BLOCKS) {
      const scenes = MAIN_SCENES.slice(b.from - 1, b.to);
      expect(scenes.every(s => s.speaker === b.speaker)).toBe(true);
      expect(scenes.reduce((n, s) => n + s.timing.seconds, 0)).toBe(b.seconds);
    }
    expect(SPEAKER_BLOCKS.reduce((n, b) => n + b.seconds, 0)).toBe(TOTAL_SECONDS);
  });

  it('jede Annahme verweist auf einen Anhang B4–B8 und ist genau 22 Mal gesetzt', () => {
    const all = JSON.stringify(MAIN_SCENES);
    const marks = [...all.matchAll(/\{A:([^|}]+)\|#(backup-\d+)\}/g)];
    expect(marks).toHaveLength(22);
    for (const m of marks) expect(['backup-4', 'backup-5', 'backup-6', 'backup-7', 'backup-8']).toContain(m[2]);
  });
});
