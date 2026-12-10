import {createContext, useEffect, type RefObject} from 'react';

/** 81 → «1:21» */
export function duration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** 81 → «01:21», negative Werte mit Minuszeichen */
export function clock(seconds: number): string {
  const neg = seconds < 0;
  const s = Math.abs(Math.round(seconds));
  return `${neg ? '−' : ''}${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Motion aus (Schalter oder prefers-reduced-motion). */
export const ReducedMotion = createContext(false);

/** Navigation zu einem Szenen-Link (#scene-N, #backup-N). */
export const Navigate = createContext<(href: string) => void>(() => {});

/** Ebene innerhalb der Bühne für Schubladen (Drawer). */
export const StageOverlay = createContext<HTMLElement | null>(null);

// Fokusfalle: Tab bleibt im offenen Element, beim Schliessen kehrt der Fokus zurück.
// Bei verschachtelten Fallen gilt nur die oberste.
const stack: object[] = [];
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const id = {};
    stack.push(id);
    const before = document.activeElement as HTMLElement | null;
    const items = () => Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(n => n.getClientRects().length > 0);
    (items()[0] ?? el).focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || stack[stack.length - 1] !== id) return;
      const list = items();
      if (!list.length) { e.preventDefault(); return; }
      const f = list[0], l = list[list.length - 1];
      if (!el.contains(document.activeElement)) { e.preventDefault(); f.focus(); }
      else if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
      else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      stack.splice(stack.indexOf(id), 1);
      if (before && document.contains(before)) before.focus();
    };
  }, [active, ref]);
}

/** Nach einem Mausklick den Fokus vom Knopf nehmen, damit die Leertaste danach wieder «Weiter» heisst. */
export function blurAfterPointer(e: {detail: number; currentTarget: HTMLElement}) {
  if (e.detail > 0) e.currentTarget.blur();
}
