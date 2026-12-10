import {s22} from '../content/scenes.de';
import {KickerTitle, PillGroup, Reveal, StepCircle} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0 Empfehlung · 1 Was wir heute brauchen · 2 Schlusssatz
export default function Scene22({step}: SceneProps) {
  const b = s22.body;
  return (
    <div className="scene-pad s22">
      <div className="s22-img hearth"><img src="/media/kaminofen.png" alt={b.image.alt}/></div>
      <div className="s22-copy">
        <KickerTitle kicker={s22.kicker} title={s22.title}/>
        <div className="s22-pills">{s22.pills.map(g => <PillGroup key={g.stage} group={g}/>)}</div>
        <p className="lead s22-summary">{b.summary}</p>
        <p className="card-title accent">{b.target}</p>
        <Reveal show={step >= 1} className="s22-asks">
          <p className="kicker kt-kicker">{b.asksTitle}</p>
          <ol className="stagger">
            {b.asks.map((a, i) => <li key={a}><StepCircle>{i + 1}</StepCircle><span className="body">{a}</span></li>)}
          </ol>
        </Reveal>
        <Reveal show={step >= 2}><p className="slide-title s22-closing">{b.closing}</p></Reveal>
      </div>
    </div>
  );
}
