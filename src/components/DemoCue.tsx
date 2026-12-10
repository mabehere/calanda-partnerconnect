import {ExternalLink} from 'lucide-react';
import {PROTOTYPE_URL, type DemoCue as DemoData, type SceneBase} from '../content/scenes.de';
import {DemoDrawing} from './DemoDrawing';
import {KickerTitle} from './ui';

const hasPrototype = __HAS_PROTOTYPE__ && !PROTOTYPE_URL.startsWith('<<');

/** Übergabe an den klickbaren Prototyp (Russ-Szene). */
export function DemoCue({scene, cue}: {scene: SceneBase; cue: DemoData}) {
  return (
    <div className="scene-pad demo">
      <KickerTitle kicker={scene.kicker} title={scene.title} pills={scene.pills}/>
      <p className="lead demo-lead">{cue.lead}</p>
      <ol className={`demo-chapters stagger${cue.chapters.length > 3 ? ' is-many' : ''}`}>
        {cue.chapters.map((c, i) => (
          <li key={c.no} className="demo-card">
            <div className="demo-illustration"><span className="kpi demo-no">{c.no}</span><DemoDrawing id={scene.id} index={i}/></div>
            <span className="card-title">{c.title}</span>
            <span className="body demo-text">{c.text}</span>
          </li>
        ))}
      </ol>
      <div className="demo-foot">
        <p className="caption demo-meta">{cue.meta}<br/>{cue.disclaimer}</p>
        {hasPrototype
          ? <a className="btn-primary card-title" href={PROTOTYPE_URL} target="_blank" rel="noopener">Prototyp öffnen <ExternalLink size={16} aria-hidden/></a>
          : <span className="demo-missing"><button className="btn-primary card-title" disabled>Prototyp öffnen <ExternalLink size={16} aria-hidden/></button><span className="caption">Link folgt</span></span>}
      </div>
    </div>
  );
}
