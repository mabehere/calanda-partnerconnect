import {s20} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {Rich} from '../components/Rich';
import {CaptionArea, DataTable, KickerTitle, KpiTile, LinkChip, Reveal} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0 einmalig · 1 laufend · 2 Luft zum Budget
export default function Scene20({step}: SceneProps) {
  const b = s20.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s20.kicker} title={s20.title} pills={s20.pills}/>
      <div className="row s20-row">
        <div className="grow s20-col">
          <DataTable table={b.oneOff} numeric={[1, 2]} dense/>
          <p className="caption muted"><Rich text={b.oneOffNote}/></p>
        </div>
        <div className="grow s20-col">
          <Reveal show={step >= 1}><DataTable table={b.monthly} numeric={[1]} dense/></Reveal>
          <Reveal show={step >= 2} className="s20-kpis">
            {b.headroom.map(k => <KpiTile key={k.label} kpi={k} compact run={step >= 2}/>)}
          </Reveal>
        </div>
      </div>
      <div className="bottom-row">
        <CaptionArea scene={s20}/>
        <div className="s20-actions"><LinkChip link={b.link}/><Drawer data={b.drawer}/></div>
      </div>
    </div>
  );
}
