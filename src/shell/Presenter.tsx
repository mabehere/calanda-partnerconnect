import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {MAIN_SCENES, TOTAL_SECONDS} from '../content/scenes.de';
import {plannedStart, type Pos} from '../lib/nav';
import {clock, Navigate} from '../lib/util';
import {NoteBody, Timer} from './Overlays';
import {CHANNEL, type Msg} from './channel';

/** Separates Presenter-Fenster (?presenter=1). Folgt dem Hauptfenster über BroadcastChannel. */
export default function Presenter() {
  const [state, setState] = useState<{pos: Pos; elapsed: number; running: boolean}>({pos: {kind: 'main', index: 0, step: 0}, elapsed: 0, running: false});
  const ch = useRef<BroadcastChannel | null>(null);
  const send = (m: Msg) => ch.current?.postMessage(m);

  useEffect(() => {
    const c = new BroadcastChannel(CHANNEL);
    ch.current = c;
    c.onmessage = (e: MessageEvent<Msg>) => { if (e.data.t === 'state') setState(e.data); };
    c.postMessage({t: 'hello'} satisfies Msg);
    return () => c.close();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.key === ' ' && (e.target as Element).closest('button,a'))) return;
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); send({t: 'cmd', cmd: 'next'}); }
      if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); send({t: 'cmd', cmd: 'prev'}); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const {pos, elapsed, running} = state;
  const main = pos.kind === 'main';
  const plan = main ? plannedStart(pos.index) : null;
  const nextScene = main ? MAIN_SCENES[pos.index + 1] : undefined;
  return (
    <Navigate.Provider value={href => send({t: 'nav', href})}>
      <div className="presenter" data-theme="light">
        <main className="presenter-main">
          <NoteBody pos={pos}/>
        </main>
        <aside className="presenter-side">
          <p className="kicker kt-kicker">Zeit</p>
          <Timer elapsed={elapsed} running={running} onToggle={() => send({t: 'cmd', cmd: 'timer'})} onReset={() => send({t: 'cmd', cmd: 'reset'})}/>
          <p className="body">Verbleibend <strong>{clock(TOTAL_SECONDS - elapsed)}</strong></p>
          {plan !== null && <p className="body">Plan für diese Szene ab {clock(plan)} · {elapsed > plan + 30 ? `${clock(elapsed - plan)} später` : 'im Plan'}</p>}
          <p className="kicker kt-kicker">Als Nächstes</p>
          <p className="body">{nextScene ? `${nextScene.label} · ${nextScene.title}` : 'Ende, danach Fragen'}</p>
          <div className="presenter-nav">
            <button className="icon-btn" aria-label="Zurück" onClick={() => send({t: 'cmd', cmd: 'prev'})}><ArrowLeft size={20}/></button>
            <button className="btn-primary card-title" onClick={() => send({t: 'cmd', cmd: 'next'})}>Weiter <ArrowRight size={18} aria-hidden/></button>
          </div>
        </aside>
      </div>
    </Navigate.Provider>
  );
}
