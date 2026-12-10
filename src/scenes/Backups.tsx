// Backup-Szenen B1–B9 (Anhang). Dichter als die Hauptszenen, aber nie unter 11 px.
import {b1, b2, b3, b4, b5, b6, b7, b8, b9, type Card, type Stage} from '../content/scenes.de';
import {Rich} from '../components/Rich';
import {DataTable, InfoCard, KickerTitle, PillGroup, ReqTag, Segmented, StagePill, StatementBox, StepRow, useStepped} from '../components/ui';
import type {SceneProps} from './index';

const sceneLabel = (href: string) => (href.startsWith('#backup-') ? `B${href.slice(8)}` : href.slice(7));

export function B1(_: SceneProps) {
  const b = b1.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b1.kicker} title={b1.title}/>
      <table className="data-table b1-table">
        <thead><tr>{b.head.map(h => <th key={h} className="caption">{h}</th>)}</tr></thead>
        <tbody>
          {b.rows.map(r => (
            <tr key={r.id}>
              <td><ReqTag id={r.id}/></td>
              <td className="card-title">{r.name}</td>
              <td><StagePill stage={r.stage}/></td>
              <td className="body"><Rich text={r.scenes.map(h => `[${sceneLabel(h)}](${h})`).join(' · ')}/></td>
              <td className="caption"><Rich text={r.demo}/></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caption muted b-foot">{b.dependencies}</p>
    </div>
  );
}

// Schritte: MVP · Stufe 2 · Stufe 3 · KI-Pilot. Klick auf eine Stufe zeigt sie ebenfalls.
export function B2({step}: SceneProps) {
  const b = b2.body;
  const [i, setI] = useStepped(step, step);
  const cur = b.stages[i];
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b2.kicker} title={b2.title}/>
      <div className="b2-stages" role="tablist" aria-label="Ausbaustufe">
        {b.stages.map((st, k) => (
          <button key={st.stage} role="tab" aria-selected={k === i} className={`b2-stage ${k === i ? 'is-on' : ''}`} onClick={() => setI(k)}>
            <PillGroup group={{stage: st.stage, reqs: st.reqs}}/>
            <span className="caption b2-when">{st.when}</span>
            <span className="caption muted">{st.text}</span>
          </button>
        ))}
      </div>
      <div className="b2-items" style={{gridTemplateColumns: `repeat(${cur.items.length}, 1fr)`}} role="tabpanel">
        {cur.items.map(it => (
          <InfoCard key={it.id} title={<><ReqTag id={it.id}/> {it.name}</>} className="b2-item">
            {it.when && <p className="caption muted">{it.when}</p>}
            {it.lines.map(l => <p key={l} className="body"><Rich text={l}/></p>)}
          </InfoCard>
        ))}
      </div>
      <p className="caption muted b-foot"><Rich text={b.dependencies}/></p>
    </div>
  );
}

// Schritte: Nur MVP · + Stufe 2 · Zielbild. Umschalter zeigt dieselben vier Journeys je Stufe.
export function B3({step}: SceneProps) {
  const b = b3.body;
  const [i, setI] = useStepped(String(step), step);
  const col = Number(i);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b3.kicker} title={b3.title}/>
      <div className="b3-bar">
        <Segmented label="Ausbaustufe" value={i} onChange={setI} options={b.columns.map((c, k) => ({id: String(k), label: c.title}))}/>
        <span className="caption muted">{b.columns[col].sub}</span>
      </div>
      <div className="b3-grid">
        {b.rows.map(r => (
          <div key={r.journey} className="card info-card">
            <p className="card-title">{r.journey}</p>
            <p className="kicker muted">{r.reqs}</p>
            <p className="body"><Rich text={r.cells[col]}/></p>
          </div>
        ))}
      </div>
      <p className="caption b-foot"><b>{b.footer.split(':')[0]}:</b>{b.footer.slice(b.footer.indexOf(':') + 1)}</p>
    </div>
  );
}

export function B4(_: SceneProps) {
  const b = b4.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b4.kicker} title={b4.title}/>
      <div className="row b-row">
        <InfoCard title={b.assumptionsTitle} className="grow">
          <ul className="bullets b-list">{b.assumptions.map(a => <li key={a} className="caption"><Rich text={a}/></li>)}</ul>
        </InfoCard>
        <div className="grow b-stack">
          <InfoCard title={b.sourcesTitle}>
            <ul className="bullets b-list">{b.sources.map(a => <li key={a} className="caption">{a}</li>)}</ul>
          </InfoCard>
          <InfoCard title={b.aiTitle} lines={[b.ai]} dense/>
        </div>
      </div>
    </div>
  );
}

function Sections({scene}: {scene: typeof b5 | typeof b6 | typeof b7}) {
  const b = scene.body as {sections: Card[]; sources: string};
  return (
    <div className="scene-pad">
      <KickerTitle kicker={scene.kicker} title={scene.title}/>
      <div className="b-sections">
        {b.sections.map(c => (
          <InfoCard key={c.title} title={c.title}>
            <ul className="bullets b-list">{c.lines.map(l => <li key={l} className="caption"><Rich text={l}/></li>)}</ul>
          </InfoCard>
        ))}
      </div>
      <p className="caption muted b-foot"><Rich text={b.sources}/></p>
    </div>
  );
}
export const B5 = () => <Sections scene={b5}/>;
export const B6 = () => <Sections scene={b6}/>;
export const B7 = () => <Sections scene={b7}/>;

export function B8(_: SceneProps) {
  const b = b8.body;
  const stages: [Stage, typeof b.stage2][] = [['Stufe 2', b.stage2], ['Stufe 3', b.stage3]];
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b8.kicker} title={b8.title}/>
      <div className="row b-row b8-row">
        {stages.map(([stage, s]) => (
          <div key={stage} className="grow b-stack b8-col">
            <DataTable table={s.oneOff} numeric={[1, 2]} dense
              headFirst={<><StagePill stage={stage}/> {s.title.split(' · ')[1]} · einmalig</>}/>
            <DataTable table={s.monthly} numeric={[1]} dense/>
            <ul className="bullets b-list">{s.notes.map(n => <li key={n} className="caption muted"><Rich text={n}/></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="row b-overall">
        <p className="caption grow"><b>{b.overall.split(':')[0]}:</b>{b.overall.slice(b.overall.indexOf(':') + 1)}</p>
        <p className="caption muted b8-sources">{b.sources}</p>
      </div>
    </div>
  );
}

/** B9: Arbeitsweise und KI-Nutzung (neu, nicht im Deck; siehe REVIEW.md). */
export function B9(_: SceneProps) {
  const b = b9.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={b9.kicker} title={b9.title}/>
      <div className="b9-steps"><StepRow steps={b.steps} shown={b.steps.length} current={null}/></div>
      <div className="b9-cards stagger">
        {b.cards.map(c => (
          <InfoCard key={c.title} title={c.title} dense>
            <ul className="bullets b-list">{c.lines.map(l => <li key={l} className="body"><Rich text={l}/></li>)}</ul>
          </InfoCard>
        ))}
      </div>
      <div className="b9-principle"><StatementBox statement={b.principle}/></div>
    </div>
  );
}
