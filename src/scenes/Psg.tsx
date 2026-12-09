// Problem · Lösung · Ziel (Szenen 10 und 13)
import type {Card, Drawer as DrawerData} from '../content/scenes.de';
import type {SceneBase} from '../content/scenes.de';
import {Comparison} from '../components/Comparison';
import {Drawer} from '../components/Drawer';
import {Rich} from '../components/Rich';
import {CaptionArea, KickerTitle, Reveal} from '../components/ui';

export interface PsgBody {
  problem: Card; solution: Card;
  goal: {title: string; value: string; label: string};
  caption: string; drawer: DrawerData;
}

// Schritte: 0 Problem · 1 Lösung · 2 Ziel
export function Psg({scene, body: b, step}: {scene: SceneBase; body: PsgBody; step: number}) {
  const [before, after] = b.goal.value.split('→').map(s => s.trim());
  return (
    <div className="scene-pad">
      <KickerTitle kicker={scene.kicker} title={scene.title} pills={scene.pills}/>
      <div className="psg">
        {[b.problem, b.solution].map((c, i) => (
          <Reveal key={c.title} show={step >= i} className="psg-col">
            <div className="card psg-card">
              <p className="kicker kt-kicker">{c.title}</p>
              {c.lines.map(l => <p key={l} className="lead"><Rich text={l}/></p>)}
            </div>
          </Reveal>
        ))}
        <Reveal show={step >= 2} className="psg-col">
          <div className="card psg-card psg-goal" data-theme="dark">
            <p className="kicker kt-kicker">{b.goal.title}</p>
            <p className="kpi psg-value"><Rich text={b.goal.value}/></p>
            {after && <Comparison before={before} after={after}/>}
            <p className="body">{b.goal.label}</p>
          </div>
        </Reveal>
      </div>
      <div className="bottom-row">
        <CaptionArea scene={scene}><p className="caption muted">{b.caption}</p></CaptionArea>
        <Drawer data={b.drawer}/>
      </div>
    </div>
  );
}
