import {useRef, type ReactNode} from 'react';
import {Download, ExternalLink, MonitorUp, Pause, Play, RotateCcw, X} from 'lucide-react';
import {AI_DISCLOSURE, BACKUP_SCENES, CHAPTERS, DOWNLOADS, MAIN_SCENES, SOURCES, SPEAKER_BLOCKS, TOTAL_SECONDS} from '../content/scenes.de';
import {RichParas} from '../components/Rich';
import {plannedStart, sceneAt, type Pos} from '../lib/nav';
import {clock, duration, useFocusTrap} from '../lib/util';

function Modal({label, onClose, children, wide = false}: {label: string; onClose: () => void; children: ReactNode; wide?: boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true);
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div ref={ref} className={`modal ${wide ? 'is-wide' : ''}`} role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="slide-title">{label}</h2>
          <button className="icon-btn" aria-label={`${label} schliessen`} onClick={onClose}><X size={20}/></button>
        </div>
        {children}
      </div>
    </div>
  );
}

const GROUPS = [
  {title: 'Auftakt', no: '', scenes: MAIN_SCENES.filter(s => s.chapter === null)},
  ...CHAPTERS.map(c => ({title: c.title, no: c.no, scenes: MAIN_SCENES.filter(s => s.chapter === c.id)})),
];

export function Overview({pos, onJump, onClose}: {pos: Pos; onJump: (index: number) => void; onClose: () => void}) {
  return (
    <Modal label="Kapitelübersicht" onClose={onClose} wide>
      <div className="overview">
        {GROUPS.map(g => (
          <section key={g.title} className="overview-col">
            <p className="kicker kt-kicker">{g.no ? `${g.no} · ` : ''}{g.title}</p>
            <p className="caption muted">{duration(g.scenes.reduce((n, s) => n + s.timing.seconds, 0))} min</p>
            {g.scenes.map(s => {
              const i = MAIN_SCENES.indexOf(s);
              const current = pos.kind === 'main' && pos.index === i;
              return (
                <button key={s.id} className={`overview-card ${current ? 'is-current' : ''}`} aria-current={current ? 'true' : undefined} onClick={() => onJump(i)}>
                  <span className="step">{s.label}</span>
                  <span className="body">{s.title}</span>
                  <span className="caption muted">{duration(s.timing.seconds)}{s.timing.estimated ? ' (geschätzt)' : ''}{s.speaker ? ` · ${s.speaker}` : ''}</span>
                </button>
              );
            })}
          </section>
        ))}
      </div>
      <p className="caption muted overview-total">
        Total {duration(TOTAL_SECONDS)} min · {SPEAKER_BLOCKS.map(b => `${b.speaker} ${b.from}–${b.to} (${duration(b.seconds)})`).join(' · ')}
      </p>
    </Modal>
  );
}

export function Sources({onBackup, onClose}: {onBackup: (index: number) => void; onClose: () => void}) {
  return (
    <Modal label="Quellen & Backup" onClose={onClose} wide>
      <div className="sources">
        <section>
          <p className="kicker kt-kicker">Quellen</p>
          <ul className="bullets">
            {SOURCES.map(s => (
              <li key={s.text} className="body">
                {s.url ? <a className="rich-link" href={s.url} target="_blank" rel="noopener">{s.text} <ExternalLink size={12} aria-hidden/></a> : s.text}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="kicker kt-kicker">Backup-Szenen</p>
          <ul className="backup-list">
            {BACKUP_SCENES.map((b, i) => (
              <li key={b.id}><button className="overview-card" onClick={() => onBackup(i)}><span className="step">{b.label}</span><span className="body">{b.title}</span></button></li>
            ))}
          </ul>
          <p className="kicker kt-kicker">Downloads</p>
          <ul className="bullets">
            {DOWNLOADS.map(d => <li key={d.href} className="body"><a className="rich-link" href={d.href} download><Download size={14} aria-hidden/> {d.label}</a></li>)}
          </ul>
          <p className="kicker kt-kicker">KI-Offenlegung</p>
          <p className="body">{AI_DISCLOSURE}</p>
          <p className="caption muted">Caleira AG, Figuren und Vorgänge sind fiktiv. Zielwerte und Kosten sind Annahmen (siehe B4–B8).</p>
        </section>
      </div>
    </Modal>
  );
}

interface NotesProps {
  pos: Pos; elapsed: number; running: boolean;
  onToggleTimer: () => void; onResetTimer: () => void; onClose: () => void; onPresenter: () => void;
}

export function Notes({pos, elapsed, running, onToggleTimer, onResetTimer, onClose, onPresenter}: NotesProps) {
  const ref = useRef<HTMLElement>(null);
  useFocusTrap(ref, true);
  return (
    <aside ref={ref} className="notes" aria-label="Sprechernotizen">
      <div className="modal-head">
        <p className="kicker kt-kicker">Sprechernotizen</p>
        <button className="icon-btn" aria-label="Notizen schliessen" onClick={onClose}><X size={18}/></button>
      </div>
      <Timer elapsed={elapsed} running={running} onToggle={onToggleTimer} onReset={onResetTimer}/>
      <NoteBody pos={pos}/>
      <button className="chip body" onClick={onPresenter}><MonitorUp size={16} aria-hidden/>Separates Presenter-Fenster</button>
    </aside>
  );
}

export function Timer({elapsed, running, onToggle, onReset}: {elapsed: number; running: boolean; onToggle: () => void; onReset: () => void}) {
  return (
    <div className="timer">
      <span className="kpi">{clock(elapsed)}</span>
      <span className="body muted">/ {clock(TOTAL_SECONDS)}</span>
      <button className="icon-btn" aria-label={running ? 'Timer anhalten' : 'Timer starten'} onClick={onToggle}>{running ? <Pause size={18}/> : <Play size={18}/>}</button>
      <button className="icon-btn" aria-label="Timer zurücksetzen" onClick={onReset}><RotateCcw size={16}/></button>
    </div>
  );
}

/** Kernaussage, Script, Zeitbudget, Schritt und nächste Szene. Auch im Presenter-Fenster genutzt. */
export function NoteBody({pos}: {pos: Pos}) {
  const s = sceneAt(pos);
  const main = pos.kind === 'main';
  const nextScene = main ? MAIN_SCENES[pos.index + 1] : undefined;
  const block = SPEAKER_BLOCKS.find(b => pos.index + 1 >= b.from && pos.index + 1 <= b.to);
  return (
    <div className="note-body">
      <p className="caption muted">
        {main ? `Szene ${s.label}` : `Backup ${s.label}`}
        {main && ` · Budget ${duration(s.timing.seconds)}${s.timing.estimated ? ' (geschätzt)' : ''} · Plan ab ${clock(plannedStart(pos.index))}`}
      </p>
      {main && block && <p className="caption muted">Sprechblock {block.speaker}: Szenen {block.from}–{block.to} · {duration(block.seconds)} min</p>}
      <h3 className="card-title">{s.title}</h3>
      {s.speaker && <p className="kicker kt-kicker">Spricht: {s.speaker}</p>}
      {s.steps.length > 1 && <p className="caption muted">Schritt {pos.step + 1} / {s.steps.length}: {s.steps[pos.step]}</p>}
      <p className="kicker kt-kicker">Kernaussage</p>
      <p className="lead">{s.notes.kernaussage}</p>
      <p className="kicker kt-kicker">Script</p>
      {s.notes.script ? <RichParas text={s.notes.script}/> : <p className="body muted">Keine Notizen im Deck.</p>}
      {main && <p className="caption muted">Nächste Szene: {nextScene ? `${nextScene.label} · ${nextScene.title}` : 'Ende, danach Fragen'}</p>}
    </div>
  );
}
