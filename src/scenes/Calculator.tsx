import {useState} from 'react';
import {Minus, Plus, RotateCcw} from 'lucide-react';
import {CALCULATOR} from '../content/scenes.de';
import {Segmented} from '../components/ui';
import {calculate, chf, DEFAULT_INPUT, type CalcInput} from '../lib/calculator';

const I = CALCULATOR.inputs;

/** Nutzenrechner Szene 18. Startet immer mit den Werten aus dem Deck. */
export function Calculator() {
  const [v, setV] = useState<CalcInput>(DEFAULT_INPUT);
  const r = calculate(v);
  const changed = v.f !== DEFAULT_INPUT.f || v.r !== DEFAULT_INPUT.r || v.p !== DEFAULT_INPUT.p;
  return (
    <div className="card calc" aria-label={CALCULATOR.title}>
      <div className="calc-head">
        <p className="card-title">{CALCULATOR.title}</p>
        <button className="chip caption" onClick={() => setV(DEFAULT_INPUT)} disabled={!changed}><RotateCcw size={12} aria-hidden/>Reset</button>
      </div>
      <label className="calc-row">
        <span className="caption">{I.formularnutzung.label}</span>
        <input type="range" min={I.formularnutzung.min} max={I.formularnutzung.max} step={I.formularnutzung.step} value={v.f}
          onChange={e => setV({...v, f: Number(e.target.value)})}/>
        <span className="card-title calc-val">{v.f} %</span>
      </label>
      <div className="calc-row">
        <span className="caption">{I.restaufwand.label}</span>
        <Segmented<string> label={I.restaufwand.label} value={String(v.r)} onChange={x => setV({...v, r: Number(x)})}
          options={I.restaufwand.presets.map(x => ({id: String(x), label: `${x} ${I.restaufwand.unit}`}))}/>
      </div>
      <div className="calc-row">
        <span className="caption">{I.partnerProMonat.label}</span>
        <span className="calc-stepper">
          <button className="icon-btn" aria-label="Weniger" disabled={v.p <= I.partnerProMonat.min} onClick={() => setV({...v, p: v.p - 1})}><Minus size={14}/></button>
          <span className="card-title calc-val" aria-live="polite">{v.p}</span>
          <button className="icon-btn" aria-label="Mehr" disabled={v.p >= I.partnerProMonat.max} onClick={() => setV({...v, p: v.p + 1})}><Plus size={14}/></button>
        </span>
      </div>
      <dl className="calc-out" aria-live="polite">
        <div><dt className="caption muted">Unvollständig</dt><dd key={`${r.ratePct}/${r.n}`} className="card-title calc-tick">{r.ratePct} % · {r.n} Fälle</dd></div>
        <div><dt className="caption muted">Service-Kapazität</dt><dd key={r.chfPerMonth} className="card-title calc-tick">CHF {chf(r.chfPerMonth)} / Monat</dd></div>
        <div><dt className="caption muted">Break-even je Partner</dt><dd key={r.breakEven} className="card-title calc-tick">CHF {chf(r.breakEven)} / Jahr</dd></div>
      </dl>
      <p className="caption muted">{CALCULATOR.label}</p>
    </div>
  );
}
