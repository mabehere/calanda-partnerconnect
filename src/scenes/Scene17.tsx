import {useState} from 'react';
import {s17} from '../content/scenes.de';
import {InfoCard, KickerTitle, Reveal, StatementBox} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0 Wer führt welche Daten (Liste, Klick zeigt Details) · 1 vier Grundsätze · 2 «Das ERP bleibt»
export default function Scene17({step}: SceneProps) {
  const b = s17.body;
  const [sel, setSel] = useState(0);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s17.kicker} title={s17.title} pills={s17.pills}/>
      <div className="row s17-row">
        <div className="s17-list" role="list" aria-label={b.tableHead.join(' · ')}>
          <div className="s17-head caption muted" aria-hidden><span>{b.tableHead[0]}</span><span>{b.tableHead[1]}</span></div>
          {b.ownership.map((o, i) => (
            <div key={o.data} role="listitem">
              <button className={`s17-item ${sel === i ? 'is-on' : ''}`} aria-expanded={sel === i} onClick={() => setSel(i)}>
                <span className="body">{o.data}</span>
                <span className="s17-flow" aria-hidden/><span className="req-tag kicker s17-sys">{o.leading}</span>
              </button>
              {sel === i && <p className="caption s17-others"><span className="muted">{b.tableHead[2]}: </span>{o.others}</p>}
            </div>
          ))}
        </div>
        <Reveal show={step >= 1} className="s17-cards stagger">
          {b.cards.map(c => <InfoCard key={c.title} title={c.title} lines={c.lines} dense/>)}
        </Reveal>
      </div>
      <Reveal show={step >= 2} className="s17-footer">
        <StatementBox statement={{kicker: 'Grundsatz', text: b.footer}}/>
      </Reveal>
    </div>
  );
}
