import {useContext, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {ArrowRight, Plus, X} from 'lucide-react';
import type {Drawer as DrawerData} from '../content/scenes.de';
import {Navigate, StageOverlay, useFocusTrap} from '../lib/util';
import {Rich} from './Rich';

/** Schubladen-Fläche auf der Bühne. Esc schliesst, Fokus bleibt drin und kehrt danach zurück. */
export function DrawerPanel({title, open, onClose, children}: {title: string; open: boolean; onClose: () => void; children: ReactNode}) {
  const overlay = useContext(StageOverlay);
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, open);
  if (!open || !overlay) return null;
  return createPortal(
    <div className="drawer-scrim" onClick={onClose}>
      <div
        ref={panel} className="drawer-panel" role="dialog" aria-modal="true" aria-label={title}
        onClick={e => e.stopPropagation()}
        onKeyDown={e => {
          if (e.key === 'Tab') return;
          e.stopPropagation(); // Pfeiltasten und Leertaste wechseln die Szene nicht, solange die Schublade offen ist
          if (e.key === 'Escape') onClose();
        }}
      >
        <div className="drawer-head">
          <p className="kicker drawer-title">{title}</p>
          <button className="icon-btn" aria-label="Schliessen" onClick={onClose}><X size={18}/></button>
        </div>
        {children}
      </div>
    </div>,
    overlay,
  );
}

/** Schublade mit Knopf («Daten und Systeme», «Methodik & Annahmen»). Standard: geschlossen. */
export function Drawer({data}: {data: DrawerData}) {
  const [open, setOpen] = useState(false);
  const navigate = useContext(Navigate);
  return (
    <>
      <button className="drawer-trigger body" aria-expanded={open} onClick={() => setOpen(true)}>
        <Plus size={16} aria-hidden/> {data.title}
      </button>
      <DrawerPanel title={data.title} open={open} onClose={() => setOpen(false)}>
        <ul className="drawer-list">
          {data.items.map((item, i) => <li key={i} className="body"><Rich text={item}/></li>)}
        </ul>
        {data.link && (
          <button className="drawer-link body" onClick={() => navigate(data.link!.href)}>
            {data.link.label} <ArrowRight size={16} aria-hidden/>
          </button>
        )}
      </DrawerPanel>
    </>
  );
}
