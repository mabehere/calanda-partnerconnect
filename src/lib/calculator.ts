// Nutzenrechner (Szene 18). Formeln aus dem Anhang des Decks, Konstanten aus CALCULATOR.
import {CALCULATOR} from '../content/scenes.de';

export interface CalcInput { f: number; r: number; p: number } // f in Prozent (30–90), r in Minuten, p Partner/Monat
export interface CalcResult {
  rate: number;        // Anteil unvollständiger Fälle, 0–1
  ratePct: number;     // gerundet auf ganze Prozent
  n: number;           // Fälle unvollständig pro Monat
  minutes: number;     // Servicezeit, die frei wird oder bleibt (siehe Formel)
  chfPerMonth: number; // Kapazitätswert in CHF pro Monat
  breakEven: number;   // nötiger Jahresbeitrag je neuem Partner in CHF
}

const C = CALCULATOR.constants;
const I = CALCULATOR.inputs;

export const DEFAULT_INPUT: CalcInput = {f: I.formularnutzung.default, r: I.restaufwand.default, p: I.partnerProMonat.default};

export function calculate({f, r, p}: CalcInput): CalcResult {
  const share = f / 100;
  const rate = share * C.quoteFormular + (1 - share) * C.quoteMailTelefon;
  const n = Math.round(C.servicefaelleProMonat * rate);
  const fixed = C.unvollstaendigHeute - n; // Fälle, die nicht mehr nachgefasst werden müssen
  const minutes = fixed * C.minutenJeFallHeute + n * (C.minutenJeFallHeute - r);
  return {
    rate,
    ratePct: Math.round(rate * 100),
    n,
    minutes,
    chfPerMonth: Math.round((minutes / 60) * C.chfProStunde),
    breakEven: Math.round(C.laufendeKostenProJahr / (p * 12)),
  };
}

/** Schweizer Tausendertrennzeichen ’ */
export const chf = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '’');
