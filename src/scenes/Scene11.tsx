import {s11} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {ExceptionBox, KickerTitle, Reveal, Segmented, StepRow, useStepped} from '../components/ui';
import type {SceneProps} from './index';

type Mode = 'online' | 'down';

// Schritte: 0–5 je ein Prozessschritt · 6 «ERP fällt aus» (Umschalter springt um, Ausnahmepfad erscheint)
export default function Scene11({step}: SceneProps) {
  const b = s11.body;
  const [mode, setMode] = useStepped<Mode>(step >= 6 ? 'down' : 'online', step);
  const down = mode === 'down';
  const handover = b.flow.findIndex(s => s.kpi);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s11.kicker} title={s11.title} pills={s11.pills}/>
      <div className="s06-flow"><StepRow steps={b.flow} shown={step + 1} kpiLabel={b.kpiLabel} soot={down ? handover : undefined}/></div>
      <div className="bottom-row">
        <Reveal show={down} className="s11-left"><ExceptionBox data={b.exception}/></Reveal>
        <div className="s11-right">
          <Segmented<Mode> label="ERP-Zustand" options={[{id: 'online', label: b.toggle.off}, {id: 'down', label: b.toggle.on}]} value={mode} onChange={setMode}/>
          <Drawer data={b.drawer}/>
        </div>
      </div>
    </div>
  );
}
