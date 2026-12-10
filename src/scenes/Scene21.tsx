import {s21} from '../content/scenes.de';
import {CaptionArea, KickerTitle, StepCircle, useStepped} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: Risiko 1–4 öffnen nacheinander. Ein Klick auf eine Karte öffnet sie ebenfalls.
export default function Scene21({step}: SceneProps) {
  const b = s21.body;
  const [clicked, setClicked] = useStepped(new Set<number>(), step);
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s21.kicker} title={s21.title} pills={s21.pills}/>
      <div className="s21-grid">
        {b.risks.map((r, i) => {
          const open = i <= step || clicked.has(i);
          return (
            <button key={r.no} className={`card s21-card ${open ? 'is-open' : ''}`} aria-current={i === step ? 'step' : undefined} aria-expanded={open}
              onClick={() => setClicked(new Set(clicked).add(i))}>
              <div className="s21-top">
                <StepCircle soot={!open}>{r.no}</StepCircle>
                <p className="card-title">{r.title}</p>
                <p className="caption muted">{r.rating}</p>
              </div>
              <dl className={`s21-details reveal ${open ? 'is-shown' : ''}`} aria-hidden={!open}>
                {(['warning', 'measure', 'owner'] as const).map(k => (
                  <div key={k}><dt className="kicker kt-kicker">{b.labels[k]}</dt><dd className="body">{r[k]}</dd></div>
                ))}
              </dl>
            </button>
          );
        })}
      </div>
      <CaptionArea scene={s21}><p className="caption muted">{b.caption}</p></CaptionArea>
    </div>
  );
}
