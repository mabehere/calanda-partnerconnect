import {s08} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {Rich} from '../components/Rich';
import {CaptionArea, KickerTitle} from '../components/ui';
import type {SceneProps} from './index';

// Ein Schritt: sechs Regelkarten. «Auslöser» mit Mini-Zeitleiste, «Messung» mit Merksatz.
export default function Scene08(_: SceneProps) {
  const b = s08.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s08.kicker} title={s08.title} pills={s08.pills}/>
      <div className="s08-grid stagger">
        {b.rules.map(r => {
          const last = r.title === 'Messung' ? r.lines.length - 1 : -1;
          return (
            <div key={r.title} className="card info-card">
              <p className="card-title">{r.title}</p>
              {r.title === 'Auslöser' && (
                <div className="s08-timeline" aria-hidden>
                  <span className="s08-dot is-start"/><span className="s08-line"><span className="caption muted">{b.timeline.span}</span></span><span className="s08-dot"/>
                </div>
              )}
              {r.title === 'Auslöser' && (
                <div className="s08-ends caption muted"><span>{b.timeline.from}</span><span>{b.timeline.to}</span></div>
              )}
              <ul className={r.lines.length > 1 ? 'bullets' : ''}>
                {r.lines.map((l, i) => i === last
                  ? <li key={l} className="card-title accent s08-motto">{l}</li>
                  : <li key={l} className="body"><Rich text={l}/></li>)}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="bottom-row">
        <CaptionArea scene={s08}/>
        <Drawer data={b.drawer}/>
      </div>
    </div>
  );
}
