import {ArrowLeft, ArrowRight, Grid2X2, Maximize, Minimize, NotebookPen, Undo2} from 'lucide-react';
import {CHAPTERS, MAIN_SCENES, PITCH, type ChapterId} from '../content/scenes.de';
import {ArchMark} from '../components/Arches';
import {sceneAt, type Pos} from '../lib/nav';
import {blurAfterPointer} from '../lib/util';

interface TopBarProps {
  reduced: boolean; onMotion: () => void;
  notes: boolean; onNotes: () => void;
  full: boolean; onFull: () => void;
}

export function TopBar({reduced, onMotion, notes, onNotes, full, onFull}: TopBarProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#scene-1"><ArchMark/><span className="card-title">{PITCH.brand}</span></a>
      <p className="body topbar-title">{PITCH.chromeTitle}</p>
      <div className="topbar-actions">
        <button className="chip caption" aria-pressed={!reduced} onClick={e => { onMotion(); blurAfterPointer(e); }}>
          <span className={`motion-dot ${reduced ? 'is-off' : ''}`} aria-hidden/>Motion {reduced ? 'aus' : 'an'}
        </button>
        <button className="icon-btn" aria-label="Sprechernotizen" aria-pressed={notes} title="Sprechernotizen" onClick={onNotes}><NotebookPen size={18}/></button>
        <button className="icon-btn" aria-label={full ? 'Vollbild beenden' : 'Vollbild (F)'} title={full ? 'Vollbild beenden' : 'Vollbild (F)'} onClick={e => { onFull(); blurAfterPointer(e); }}>
          {full ? <Minimize size={18}/> : <Maximize size={18}/>}
        </button>
      </div>
    </header>
  );
}

export function Rail({current, onChapter}: {current: ChapterId | null; onChapter: (id: ChapterId) => void}) {
  return (
    <nav className="rail" aria-label="Kapitel">
      {CHAPTERS.map(c => (
        <button
          key={c.id} className={`rail-item ${current === c.id ? 'is-active' : ''}`}
          aria-current={current === c.id ? 'true' : undefined} aria-label={`Kapitel ${c.no}: ${c.title}`} title={`${c.no} ${c.title}`}
          onClick={e => { onChapter(c.id); blurAfterPointer(e); }}
        >
          <span className="step">{c.no}</span>
        </button>
      ))}
    </nav>
  );
}

interface BottomBarProps {
  pos: Pos; full: boolean;
  onOverview: () => void; onSources: () => void;
  onBack: () => void; onNext: () => void;
  onJump: (index: number) => void;
  returnLabel: string | null; onReturn: () => void;
}

export function BottomBar({pos, full, onOverview, onSources, onBack, onNext, onJump, returnLabel, onReturn}: BottomBarProps) {
  const scene = sceneAt(pos);
  const steps = scene.steps.length;
  const main = pos.kind === 'main';
  const counter = main
    ? <span className="step counter">{String(pos.index + 1).padStart(2, '0')}<span className="counter-total"> / {MAIN_SCENES.length}</span></span>
    : <span className="step counter">Backup {scene.label}</span>;
  const progress = (
    <div className="progress" role="group" aria-label="Fortschritt">
      {MAIN_SCENES.map((s, i) => (
        <button
          key={s.id} className={`seg ${main && i === pos.index ? 'is-current' : main && i < pos.index ? 'is-past' : ''}`}
          aria-label={`Szene ${i + 1}: ${s.title}`} aria-current={main && i === pos.index ? 'step' : undefined}
          onClick={e => { onJump(i); blurAfterPointer(e); }} tabIndex={full ? -1 : 0}
        />
      ))}
    </div>
  );
  if (full) return <footer className="bottombar is-thin">{progress}{counter}</footer>;
  return (
    <footer className="bottombar">
      <button className="chip body" onClick={onOverview}><Grid2X2 size={16} aria-hidden/>Kapitelübersicht</button>
      <div className="bottom-center">
        {counter}
        {progress}
        <span className="caption step-info">{steps > 1 ? `Schritt ${pos.step + 1} / ${steps}` : ''}</span>
      </div>
      <div className="bottom-right">
        {returnLabel && <button className="chip body" onClick={e => { onReturn(); blurAfterPointer(e); }}><Undo2 size={16} aria-hidden/>{returnLabel}</button>}
        <button className="chip body" onClick={onSources}>Quellen & Backup</button>
        <button className="icon-btn" aria-label="Zurück" title="Zurück (←)" onClick={e => { onBack(); blurAfterPointer(e); }}><ArrowLeft size={18}/></button>
        <button className="btn-primary card-title" onClick={e => { onNext(); blurAfterPointer(e); }}>Weiter <ArrowRight size={18} aria-hidden/></button>
      </div>
    </footer>
  );
}
