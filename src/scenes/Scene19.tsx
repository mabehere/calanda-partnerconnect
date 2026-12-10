import {CirclePlus} from 'lucide-react';
import {useState} from 'react';
import {s19} from '../content/scenes.de';
import {DrawerPanel} from '../components/Drawer';
import {Rich} from '../components/Rich';
import {CaptionArea, ExceptionBox, InfoCard, KickerTitle, LinkChip, Reveal, StagePill, StepCircle} from '../components/ui';
import type {SceneProps} from './index';

// Schritte: 0 sechs Monate mit Freigaben (Klick auf Monat → Kriterium und Rolle) · 1 Pilotziel verfehlt · 2 Danach
export default function Scene19({step}: SceneProps) {
  const b = s19.body;
  const [open, setOpen] = useState<number | null>(null);
  const m = open === null ? null : b.months[open];
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s19.kicker} title={s19.title} pills={s19.pills}/>
      <ol className="step-row s19-months" style={{'--n': b.months.length} as React.CSSProperties}>
        {b.months.map((mo, i) => (
          <li key={mo.no} className="step-item">
            <button className="s19-month" aria-haspopup="dialog" aria-expanded={open === i} onClick={() => setOpen(i)} title={`${b.gateLabel}: ${mo.gate}`}>
              <div className="step-head"><StepCircle>{mo.no}</StepCircle></div>
              <span className="kicker kt-kicker">{mo.label.split(' · ')[1] ?? mo.label}<CirclePlus size={12} aria-hidden/></span>
              <span className="body">{mo.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <Reveal show={step >= 1} className="s19-fail"><ExceptionBox data={{lines: [b.failRule]}}/></Reveal>
      <Reveal show={step >= 2} className="s19-after">
        <div className="s19-after-head">
          <p className="kicker kt-kicker">{b.afterTitle}</p>
          <CaptionArea scene={s19}/>
          <LinkChip link={b.link}/>
        </div>
        <div className="s19-after-cards stagger">
          {b.after.map(a => (
            <InfoCard key={a.stage} title={<StagePill stage={a.stage}/>} lines={a.lines} dense/>
          ))}
        </div>
      </Reveal>
      <DrawerPanel title={m ? `${m.label} · ${b.gateLabel}` : ''} open={m !== null} onClose={() => setOpen(null)}>
        {m && (
          <div className="s19-detail">
            <p className="card-title">{m.gate}</p>
            <p className="body"><Rich text={m.criterion}/></p>
            <p className="caption muted">Freigabe durch</p>
            <p className="card-title">{m.role}</p>
          </div>
        )}
      </DrawerPanel>
    </div>
  );
}
