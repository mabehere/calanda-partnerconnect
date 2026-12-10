import {s06} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {ExceptionBox, KickerTitle, Reveal, StepRow} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0–6 je ein Prozessschritt · 7 Ausnahmefall
export default function Scene06({step}: SceneProps) {
  const b = s06.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s06.kicker} title={s06.title} pills={s06.pills}/>
      <div className="s06-flow"><StepRow steps={b.flow} shown={step + 1}/></div>
      <div className="s06-bottom">
        <Reveal show={step >= 7} className="s06-exception"><ExceptionBox data={b.exception}/></Reveal>
        <Drawer data={b.drawer}/>
      </div>
    </div>
  );
}
