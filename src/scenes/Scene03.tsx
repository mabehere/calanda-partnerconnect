import {s03, type Stage} from '../content/scenes.de';
import {CaptionArea, KickerTitle, Reveal, Segmented, StagePill, StepCircle, useStepped} from '../components/ui';
import type {SceneProps} from './index';

const VIEWS: {id: Stage; label: string}[] = [
  {id: 'MVP', label: 'MVP'}, {id: 'Stufe 2', label: 'Stufe 2'}, {id: 'Stufe 3', label: 'Stufe 3'}, {id: 'KI-Pilot', label: 'KI-Pilot'},
];

// Schritte: 0 Systembild (Ansicht MVP) · 1 drei Grundsätze. Andere Stufen per Klick.
export default function Scene03({step}: SceneProps) {
  const b = s03.body;
  const [view, setView] = useStepped<Stage>(b.defaultView, step);
  const live = new Set(b.stageViews[view]);
  // Eine Zeile ist live, wenn ihr Knoten live ist oder genau diese Stufe des Knotens (z. B. «int:Stufe 3»).
  const lineLive = (node: string, stage?: Stage) => live.has(node) || live.has(`${node}:${stage}`);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s03.kicker} title={s03.title} pills={s03.pills}/>
      <div className="s03-bar">
        <span className="caption muted">Ansicht</span>
        <Segmented label="Ausbaustufe anzeigen" options={VIEWS} value={view} onChange={setView}/>
      </div>
      <div className="s03-chain">
        {b.nodes.map((n, i) => {
          const on = live.has(n.id) || [...live].some(k => k.startsWith(`${n.id}:`));
          return (
            <div key={n.id} className="s03-cell">
              <div className={`s03-node ${on ? 'is-live' : 'is-later'}`}>
                <p className="card-title">{n.title}</p>
                {n.lines.map(l => (
                  <p key={l.text} className={`body s03-line ${lineLive(n.id, l.stage) ? '' : 'is-off'}`}>
                    {l.stage && <StagePill stage={l.stage}/>} {l.text}
                  </p>
                ))}
              </div>
              {i < b.nodes.length - 1 && (
                <svg key={view} className="s03-arrow" width="24" height="16" aria-hidden style={{'--i': i} as React.CSSProperties}>
                  <path d="M0 8H22 M16 2L22 8L16 14" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              )}
            </div>
          );
        })}
      </div>
      <div className="s03-modules">
        <span className="kicker kt-kicker">{b.laterTitle}</span>
        {b.modules.map(m => (
          <span key={m.id} className={`s03-module ${live.has(m.id) ? 'is-live' : 'is-later'}`}>
            <span className="body">{m.title}</span><StagePill stage={m.stage}/>
          </span>
        ))}
      </div>
      <Reveal show={step >= 1} className="s03-principles stagger">
        {b.principles.map((p, i) => (
          <div key={p.text} className="s03-principle">
            <StepCircle>{i + 1}</StepCircle>
            <div><p className="body">{p.text}</p><StagePill stage={p.stage} label={p.label}/></div>
          </div>
        ))}
      </Reveal>
      <CaptionArea scene={s03}><p className="caption muted">{b.caption}</p></CaptionArea>
    </div>
  );
}
