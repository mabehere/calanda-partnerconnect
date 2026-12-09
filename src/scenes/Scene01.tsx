import {s01} from '../content/scenes.de';
import {KickerTitle, StepCircle} from '../components/ui';

export default function Scene01() {
  const b = s01.body;
  return (
    <div className="scene-pad s01">
      <div className="s01-art hearth"><img src="/media/kaminofen.png" alt={b.image.alt}/></div>
      <div className="s01-copy">
        <KickerTitle kicker={s01.kicker} title={s01.title} hero/>
        <p className="lead s01-sub">{b.subline}</p>
      </div>
      <div className="s01-team">
        <p className="kicker kt-kicker">{b.agency}</p>
        <ul className="s01-grid">
          {b.team.map(m => (
            <li key={m.name}>
              <StepCircle>{m.name[0]}</StepCircle>
              <span>
                <span className="card-title s01-name">{m.name}</span>
                <span className="caption s01-role">{m.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
