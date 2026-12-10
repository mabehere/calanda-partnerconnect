import {describe, expect, it} from 'vitest';
import {calculate, chf, DEFAULT_INPUT} from './calculator';

describe('Nutzenrechner (Szene 18)', () => {
  it('reproduziert das Deck bei Standardwerten', () => {
    const r = calculate(DEFAULT_INPUT);
    expect(DEFAULT_INPUT).toEqual({f: 60, r: 5, p: 2});
    expect(r.ratePct).toBe(17);
    expect(r.n).toBe(34);
    expect(r.minutes).toBe(36 * 20 + 34 * 15);
    expect(r.chfPerMonth).toBe(1230);
    expect(r.breakEven).toBe(1450);
  });
  it('Formularnutzung: 50 % → 20 %, 80 % → 11 %', () => {
    expect(calculate({...DEFAULT_INPUT, f: 50}).ratePct).toBe(20);
    expect(calculate({...DEFAULT_INPUT, f: 80}).ratePct).toBe(11);
  });
  it('Restaufwand: 10 Min. → CHF 1’060, 0 Min. → CHF 1’400', () => {
    expect(calculate({...DEFAULT_INPUT, r: 10}).chfPerMonth).toBe(1060);
    expect(calculate({...DEFAULT_INPUT, r: 0}).chfPerMonth).toBe(1400);
  });
  it('Break-even: 1 Partner pro Monat → CHF 2’900', () => {
    expect(calculate({...DEFAULT_INPUT, p: 1}).breakEven).toBe(2900);
  });
  it('formatiert mit Schweizer Tausendertrennzeichen', () => {
    expect(chf(1230)).toBe('1’230');
    expect(chf(34800)).toBe('34’800');
    expect(chf(950)).toBe('950');
  });
});
