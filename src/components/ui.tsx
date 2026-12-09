// Gemeinsame Bausteine des Design-Systems «Caleira Pitch». Farben nur über Tokens (styles.css).
import {useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {ArrowRight, Mail} from 'lucide-react';
import type {Table} from '../content/scenes.de';
import {ASSUMPTION_LEGEND, type ExceptionBox as ExceptionData, type Kpi, type SceneBase, type Stage, type StagePillGroup, type Statement, type Step} from '../content/scenes.de';
import {Navigate, ReducedMotion} from '../lib/util';
import {hasMarkup, Rich, usesAssumptions} from './Rich';

const STAGE_KEY: Record<Stage, string> = {'MVP': 'mvp', 'Stufe 2': 's2', 'Stufe 3': 's3', 'KI-Pilot': 'ki'};

export function StagePill({stage, label}: {stage: Stage; label?: string}) {
  return <span className="stage-pill kicker" data-stage={STAGE_KEY[stage]}>{label ?? stage}</span>;
}

export function ReqTag({id}: {id: string}) {
  return <span className="req-tag kicker">{id}</span>;
}

export function PillGroup({group}: {group: StagePillGroup}) {
  return (
    <span className="pill-group">
      <StagePill stage={group.stage} label={group.label}/>
      {group.reqs.map(r => <ReqTag key={r} id={r}/>)}
    </span>
  );
}

/** Kicker (mit Stufen-Pills rechts) und Satztitel. */
export function KickerTitle({kicker, title, pills = [], hero = false}: {kicker: string; title: string; pills?: StagePillGroup[]; hero?: boolean}) {
  return (
    <header className="kt">
      <div className="kt-line">
        <p className="kicker kt-kicker">{kicker}</p>
        {pills.length > 0 && <div className="kt-pills">{pills.map(g => <PillGroup key={g.stage + (g.label ?? '')} group={g}/>)}</div>}
      </div>
      <h1 className={hero ? 'title-hero kt-title' : 'slide-title kt-title'}>{title}</h1>
    </header>
  );
}

/** Ein- und Ausblenden pro Schritt. Unsichtbares bleibt im Layout, ist aber nicht fokussierbar. */
export function Reveal({show, children, className = '', style}: {show: boolean; children: ReactNode; className?: string; style?: CSSProperties}) {
  return <div className={`reveal ${show ? 'is-shown' : ''} ${className}`} aria-hidden={!show} inert={!show} style={style}>{children}</div>;
}

export function StepCircle({children, soot = false}: {children: ReactNode; soot?: boolean}) {
  return <span className={`step-circle step ${soot ? 'is-soot' : ''}`}>{children}</span>;
}

/** Schrittfolge mit Kreisen, 1,5 px Verbindungslinie, Akteur und optional Stufen-Pill. shown = Anzahl sichtbarer Schritte. */
export function StepRow({steps, shown, kpiLabel = 'KPI-Messpunkt', soot, current = soot ?? shown - 1}: {steps: Step[]; shown: number; kpiLabel?: string; soot?: number; current?: number | null}) {
  return (
    <ol className="step-row" style={{'--n': steps.length} as CSSProperties}>
      {steps.map((s, i) => (
        <li key={i} aria-current={i === current && i < shown ? 'step' : undefined} className={`step-item reveal ${i < shown ? 'is-shown' : ''}`} aria-hidden={i >= shown} inert={i >= shown}>
          <div className="step-head">
            {s.kpi && <span className="kicker step-kpi">{kpiLabel}</span>}
            <StepCircle soot={soot === i}>{i + 1}</StepCircle>
          </div>
          <p className="body step-text"><Rich text={s.text}/></p>
          <p className="caption step-actor">{s.mail && <Mail size={12} aria-label="Mail" className="step-mail"/>}{s.actor}</p>
          {s.pill && <StagePill stage={s.pill}/>}
        </li>
      ))}
    </ol>
  );
}

/** Zahl einmal hochzählen (nur ganze Zahlen ohne weitere Ziffern im Text). */
export function CountUp({value, run}: {value: string; run: boolean}) {
  const reduced = useContext(ReducedMotion);
  const [shown, setShown] = useState(value);
  // Beim Wiedereinstieg in einen offenen Schritt sofort den Endwert zeigen.
  const done = useRef(run);
  useLayoutEffect(() => {
    const m = /^(\D*?)(\d[\d’]*)(\D*)$/.exec(value);
    if (!m || !run || reduced || done.current) return;
    done.current = true;
    const target = Number(m[2].replace(/’/g, ''));
    const fmt = (n: number) => m[1] + Math.round(n).toLocaleString('de-CH').replace(/[’']/g, '’') + m[3];
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      setShown(k === 1 ? value : fmt(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setShown(fmt(0));
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); setShown(value); };
  }, [run, reduced, value]);
  return <>{shown}</>;
}

/** KPI-Kachel: Zahl, eine Zeile Text, optional Detail. key = die eine Schlüsselzahl der Szene (gross, ember). */
export function KpiTile({kpi, run = true, compact = false}: {kpi: Kpi; run?: boolean; compact?: boolean}) {
  return (
    <div className={`kpi-tile ${kpi.key ? 'is-key' : ''}`}>
      <p className={`${kpi.key && !compact ? 'kpi-xl' : 'kpi'} kpi-value`}>{hasMarkup(kpi.value) ? <Rich text={kpi.value}/> : <CountUp value={kpi.value} run={run}/>}</p>
      <p className="body kpi-label">{kpi.label}</p>
      {kpi.detail && <p className="caption kpi-detail">{kpi.detail}</p>}
    </div>
  );
}

/** Volle Breite, Russ-Fläche, Lead-Text in Creme, Kicker in Amber. Max. eine pro Szene. */
export function StatementBox({statement}: {statement: Statement}) {
  return (
    <div className="statement" data-theme="dark">
      <p className="kicker statement-kicker">{statement.kicker}</p>
      <p className="lead statement-text"><Rich text={statement.text}/></p>
    </div>
  );
}

/** Ausnahmefall: Karte mit 3 px Flammen-Balken oben. */
export function ExceptionBox({data}: {data: ExceptionData}) {
  return (
    <div className="exception">
      {data.title && <p className="kicker exception-title">{data.title}</p>}
      {data.lines.map((l, i) => <p key={i} className="body"><Rich text={l}/></p>)}
    </div>
  );
}

export function SourceLine({children}: {children: ReactNode}) {
  return <p className="caption source-line">Quelle: {children}</p>;
}

/** Caption-Bereich unten in der Szene: Quellen, Hinweise und automatisch die Legende für Annahmen. */
export function CaptionArea({scene, children}: {scene: SceneBase; children?: ReactNode}) {
  const legend = usesAssumptions(scene);
  if (!children && !legend) return null;
  return (
    <div className="caption-area">
      {children}
      {legend && <p className="caption legend"><sup className="assumption-mark">A</sup> {ASSUMPTION_LEGEND.replace(/^A /, '')}</p>}
    </div>
  );
}

/** Umschalter (z. B. MVP / Stufe 2 …). Klicks wechseln nie die Szene. */
export function Segmented<T extends string>({label, options, value, onChange}: {label: string; options: {id: T; label: string}[]; value: T; onChange: (v: T) => void}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map(o => (
        <button key={o.id} role="radio" aria-checked={value === o.id} className={`body seg-btn ${value === o.id ? 'is-on' : ''}`} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

/** Zustand, den «Weiter» vorgibt und ein Klick vorübergehend überschreibt (bis zum nächsten Schritt). */
export function useStepped<T>(fromStep: T, step: number): [T, (v: T) => void] {
  const [override, setOverride] = useState<{v: T} | null>(null);
  useLayoutEffect(() => setOverride(null), [step]);
  return [override ? override.v : fromStep, (v: T) => setOverride({v})];
}

/** Tabelle mit Summenzeile; Zahlenspalten rechtsbündig. */
export function DataTable({table, numeric = [], dense = false, className = '', headFirst}: {table: Table; numeric?: number[]; dense?: boolean; className?: string; headFirst?: ReactNode}) {
  const cls = dense ? 'caption' : 'body';
  const al = (i: number) => (numeric.includes(i) ? 'num' : undefined);
  return (
    <table className={`data-table ${dense ? 'is-dense' : ''} ${className}`}>
      <thead><tr>{table.head.map((h, i) => <th key={i} className={`${cls} ${al(i) ?? ''}`}>{i === 0 && headFirst ? headFirst : h}</th>)}</tr></thead>
      <tbody>
        {table.rows.map((r, ri) => <tr key={ri}>{r.map((c, i) => <td key={i} className={`${cls} ${al(i) ?? ''}`}><Rich text={c}/></td>)}</tr>)}
      </tbody>
      {table.total && <tfoot><tr>{table.total.map((c, i) => <td key={i} className={`${cls} ${al(i) ?? ''}`}><Rich text={c}/></td>)}</tr></tfoot>}
    </table>
  );
}

/** Karte mit Titel und Zeilen (Text mit Markierungen). */
export function InfoCard({title, lines, dense = false, className = '', children}: {title?: ReactNode; lines?: string[]; dense?: boolean; className?: string; children?: ReactNode}) {
  return (
    <div className={`card info-card ${className}`}>
      {title && <p className="card-title">{title}</p>}
      {lines?.map((l, i) => <p key={i} className={dense ? 'caption' : 'body'}><Rich text={l}/></p>)}
      {children}
    </div>
  );
}

/** Sprung zu einer anderen Szene (meist Backup). Wechselt die Szene nur auf Klick. */
export function LinkChip({link}: {link: {label: string; href: string}}) {
  const navigate = useContext(Navigate);
  return (
    <button className="chip body link-chip" onClick={() => navigate(link.href)}>
      {link.label} <ArrowRight size={16} aria-hidden/>
    </button>
  );
}
