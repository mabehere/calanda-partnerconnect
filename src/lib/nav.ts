// Position im Pitch: Hauptszene oder Backup-Szene, plus Schritt innerhalb der Szene.
// URL: #scene-6 (Schritt 1), #scene-6/3 (Schritt 3), #backup-2.
import {MAIN_SCENES, BACKUP_SCENES, type SceneBase} from '../content/scenes.de';

export type Kind = 'main' | 'backup';
export interface Pos { kind: Kind; index: number; step: number }

export const listOf = (kind: Kind): SceneBase[] => (kind === 'main' ? MAIN_SCENES : BACKUP_SCENES);
export const sceneAt = (p: Pos): SceneBase => listOf(p.kind)[p.index];

export function clampPos(p: Pos): Pos {
  const list = listOf(p.kind);
  const index = Math.max(0, Math.min(list.length - 1, Math.trunc(p.index) || 0));
  const max = list[index].steps.length - 1;
  return {kind: p.kind, index, step: Math.max(0, Math.min(max, Math.trunc(p.step) || 0))};
}

const HASH = /^#?(scene|backup)-(\d+)(?:\/(\d+))?$/;

/** Liest eine Position aus einem Hash oder Link. null, wenn es kein Szenen-Link ist. */
export function hrefToPos(href: string): Pos | null {
  const m = HASH.exec(href.trim());
  if (!m) return null;
  return clampPos({kind: m[1] === 'scene' ? 'main' : 'backup', index: Number(m[2]) - 1, step: m[3] ? Number(m[3]) - 1 : 0});
}

export const parseHash = (hash: string): Pos => hrefToPos(hash) ?? {kind: 'main', index: 0, step: 0};

export function toHash(p: Pos): string {
  const base = `#${p.kind === 'main' ? 'scene' : 'backup'}-${p.index + 1}`;
  return p.step > 0 ? `${base}/${p.step + 1}` : base;
}

export function next(p: Pos): Pos {
  if (p.step < sceneAt(p).steps.length - 1) return {...p, step: p.step + 1};
  if (p.index < listOf(p.kind).length - 1) return {kind: p.kind, index: p.index + 1, step: 0};
  // Nach der letzten Hauptszene geht es direkt in den Anhang (Quellen & Backup).
  if (p.kind === 'main') return first('backup');
  return p;
}

export function prev(p: Pos): Pos {
  if (p.step > 0) return {...p, step: p.step - 1};
  if (p.index > 0) {
    const index = p.index - 1;
    return {kind: p.kind, index, step: listOf(p.kind)[index].steps.length - 1};
  }
  // Von der ersten Backup-Szene zurück auf die letzte Hauptszene.
  if (p.kind === 'backup') return last('main');
  return p;
}

export const first = (kind: Kind): Pos => ({kind, index: 0, step: 0});
export function last(kind: Kind): Pos {
  const list = listOf(kind);
  return {kind, index: list.length - 1, step: list[list.length - 1].steps.length - 1};
}

export const samePos = (a: Pos, b: Pos) => a.kind === b.kind && a.index === b.index && a.step === b.step;

/** Geplanter Startzeitpunkt einer Hauptszene in Sekunden (Summe der Zeitbudgets davor). */
export const plannedStart = (index: number) =>
  MAIN_SCENES.slice(0, index).reduce((sum, s) => sum + s.timing.seconds, 0);
