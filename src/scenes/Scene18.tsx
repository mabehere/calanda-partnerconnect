import {s18} from '../content/scenes.de';
import {Comparison} from '../components/Comparison';
import {Rich} from '../components/Rich';
import {CaptionArea, KickerTitle, LinkChip, Reveal} from '../components/ui';
import {Calculator} from './Calculator';
import type {SceneProps} from './index';

// Schritte: 0 drei Kennzahlen · 1 Nutzenrechnung mit Rechner
export default function Scene18({step}: SceneProps) {
  const b = s18.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s18.kicker} title={s18.title} pills={s18.pills}/>
      <div className="s18-kpis" role="table" aria-label="Kennzahlen">
        <div role="row" className="s18-kpi-row s18-kpi-head caption muted">
          <span role="columnheader">Kennzahl</span><span role="columnheader">Heute → Ziel</span><span role="columnheader">Messung</span><span role="columnheader">Verantwortlich</span>
        </div>
        {b.kpiRows.map((k, i) => (
          <div role="row" key={k.label} className="s18-kpi-row">
            <span role="cell" className="card-title">{k.label}</span>
            <span role="cell" className="step s18-val"><Comparison before={k.before} after={k.after}/>{k.before} <span className="s18-after" style={{'--i': i} as React.CSSProperties}>→ <span className={k.key ? 'accent' : undefined}><Rich text={k.after}/></span></span></span>
            <span role="cell" className="caption">{k.method}</span>
            <span role="cell" className="caption muted">{k.owner}</span>
          </div>
        ))}
      </div>
      <Reveal show={step >= 1} className="row s18-calc">
        <div className="card info-card grow">
          <p className="card-title">{b.calcTitle}</p>
          {b.calcLines.map(l => <p key={l} className="body"><Rich text={l}/></p>)}
          <div className="s18-link"><LinkChip link={b.link}/></div>
        </div>
        <div className="grow"><Calculator/></div>
      </Reveal>
      <CaptionArea scene={s18}><p className="caption muted">{b.caption}</p></CaptionArea>
    </div>
  );
}
