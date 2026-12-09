import {useContext} from 'react';
import {s04} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {CaptionArea, KickerTitle, PillGroup, Reveal, StepCircle} from '../components/ui';
import {Navigate} from '../lib/util';
import type {SceneProps} from './index';

// Schritte: 0 Marco · 1–4 je ein Moment. Klick auf einen Moment springt zur passenden Journey.
export default function Scene04({step}: SceneProps) {
  const b = s04.body;
  const navigate = useContext(Navigate);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s04.kicker} title={s04.title} pills={s04.pills}/>
      <div className="row s04-row">
        <div className="card s04-persona">
          <div className="s04-who">
            <img className="s04-avatar" src={b.persona.image.src} alt={b.persona.image.alt}/>
            <div><p className="card-title">{b.persona.name}</p><p className="caption muted">{b.persona.role}</p></div>
          </div>
          <ul className="bullets">{b.persona.facts.map(f => <li key={f} className="body">{f}</li>)}</ul>
          <p className="caption muted s04-team">{b.team}</p>
        </div>
        <ol className="s04-moments">
          {b.moments.map((m, i) => (
            <li key={m.no} aria-current={step === i + 1 ? 'step' : undefined} className={`step-item reveal ${step >= i + 1 ? 'is-shown' : ''}`} aria-hidden={step < i + 1} inert={step < i + 1}>
              <button className="s04-moment" onClick={() => navigate(m.href)} title={`Zur Journey: ${m.title}`}>
                <StepCircle>{m.no}</StepCircle>
                <span className="kicker kt-kicker">{m.month}</span>
                <span className="card-title">{m.title}</span>
                <span className="s04-pills">{m.pills.map(g => <PillGroup key={g.stage} group={g}/>)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="bottom-row">
        <CaptionArea scene={s04}><p className="caption muted">{b.caption}</p></CaptionArea>
        <Reveal show={step >= 0}><Drawer data={b.drawer}/></Reveal>
      </div>
    </div>
  );
}
