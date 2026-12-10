import {s14} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {ExceptionBox, KickerTitle, Reveal, StepRow} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0–6 je ein Prozessschritt · 7 Ausnahmefall (Eskalation)
export default function Scene14({step}: SceneProps) {
  const b = s14.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s14.kicker} title={s14.title} pills={s14.pills}/>
      <div className="s06-flow s14-flow"><StepRow steps={b.flow} shown={step + 1} kpiLabel={b.kpiLabel}/></div>
      <div className="s06-bottom">
        <Reveal show={step >= 7} className="s06-exception"><ExceptionBox data={b.exception}/></Reveal>
        <Drawer data={b.drawer}/>
      </div>
    </div>
  );
}
