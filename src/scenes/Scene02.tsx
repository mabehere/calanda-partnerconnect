import {s02} from '../content/scenes.de';
import {KickerTitle, KpiTile, Reveal, StatementBox} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0 Fakten · 1 «4 AT» · 2 «96 h» · 3 «35 %» · 4 Zielkonflikt
export default function Scene02({step}: SceneProps) {
  const b = s02.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s02.kicker} title={s02.title} pills={s02.pills}/>
      <div className="s02-row">
        <div className="card s02-facts">
          <p className="card-title">{b.factsTitle}</p>
          <ul className="bullets">{b.facts.map(f => <li key={f} className="body">{f}</li>)}</ul>
        </div>
        {b.kpis.map((k, i) => (
          <Reveal key={k.value} show={step >= i + 1} className={step === i + 1 ? 's02-kpi is-current' : 's02-kpi'}>
            <KpiTile kpi={k} run={step >= i + 1}/>
          </Reveal>
        ))}
      </div>
      <Reveal show={step >= 4} className="s02-statement">
        <StatementBox statement={b.statement}/>
      </Reveal>
    </div>
  );
}
