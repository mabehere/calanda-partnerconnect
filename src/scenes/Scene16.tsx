import {s16} from '../content/scenes.de';
import {Drawer} from '../components/Drawer';
import {Rich} from '../components/Rich';
import {CaptionArea, InfoCard, KickerTitle, KpiTile, Reveal, Segmented, StatementBox, useStepped} from '../components/ui';
import type {SceneProps} from './index';

type Mode = 'off' | 'on';

// Schritte: 0 Beispiel ohne KI · 1 mit KI und Daten/Kontrolle/Nutzen/Grenzen · 2 Pilot mit drei Zielen · 3 Empfehlung
export default function Scene16({step}: SceneProps) {
  const b = s16.body;
  const [mode, setMode] = useStepped<Mode>(step >= 1 ? 'on' : 'off', step);
  const card = mode === 'on' ? b.withKi : b.withoutKi;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s16.kicker} title={s16.title} pills={s16.pills}/>
      <div className="row s16-top">
        <div className="s16-example">
          <p className="caption muted">{b.example}</p>
          <Segmented<Mode> label="KI ein- oder ausblenden" options={[{id: 'off', label: b.toggle.off}, {id: 'on', label: b.toggle.on}]} value={mode} onChange={setMode}/>
          <InfoCard key={mode} title={card.title} lines={card.lines} dense className={mode === 'on' ? 's16-ki' : ''}>
            <div className="s16-form" aria-label="Servicefall-Formular">
              {b.form.map(f => {
                const val = mode === 'on' ? f.on : f.off;
                return (
                  <div key={f.label} className={`s16-field ${val ? 'is-filled' : 'is-empty'}`}>
                    <span className="s16-field-label">{f.label}</span>
                    <span className="s16-field-value">
                      {val ?? <span className="s16-field-hint">{f.offHint ?? 'leer'}</span>}
                      {val && mode === 'on' && f.conf && <span className="s16-conf">KI · {f.conf}</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </InfoCard>
        </div>
        <Reveal show={step >= 2} className="s16-pilot">
          <p className="kicker kt-kicker"><Rich text={b.pilotLabel}/></p>
          <div className="s16-targets stagger">
            {b.pilotTargets.map(t => <KpiTile key={t.label} kpi={t} compact run={step >= 2}/>)}
          </div>
        </Reveal>
      </div>
      <Reveal show={step >= 1} className="s16-cards stagger">
        {b.cards.map(c => <InfoCard key={c.title} title={c.title} lines={c.lines} dense/>)}
      </Reveal>
      <div className="bottom-row">
        <Reveal show={step >= 3} className="s16-rec"><StatementBox statement={b.recommendation}/></Reveal>
        <div className="s11-right">
          <CaptionArea scene={s16}/>
          <Drawer data={b.drawer}/>
        </div>
      </div>
    </div>
  );
}
