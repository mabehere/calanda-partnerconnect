// Shell der Präsentation: Szenen-Engine (Hash + Schritte), Chrome, Overlays, Presenter-Sync.
// Inhalte kommen aus src/content/scenes.de.ts, Szenen-Layouts aus src/scenes/.
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {motion, MotionConfig} from 'motion/react';
import {MAIN_SCENES} from './content/scenes.de';
import {first, hrefToPos, last, next, parseHash, prev, samePos, sceneAt, toHash, type Pos} from './lib/nav';
import {Navigate, ReducedMotion, StageOverlay} from './lib/util';
import {sceneComponent} from './scenes';
import {BottomBar, Rail, TopBar} from './shell/Chrome';
import {Notes, Overview, Sources} from './shell/Overlays';
import Presenter from './shell/Presenter';
import Print from './shell/Print';
import {CHANNEL, type Msg} from './shell/channel';

const QUERY = new URLSearchParams(location.search);

export default function App() {
  if (QUERY.has('print')) return <Print/>;
  return QUERY.has('presenter') ? <Presenter/> : <Pitch/>;
}

/** Bühne 960 × 540, gleichmässig skaliert in den freien Platz. */
function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const {width, height} = e.contentRect;
      setScale(Math.max(0.1, Math.min(width / 960, height / 540)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return {ref, scale};
}

function Pitch() {
  const [pos, setPos] = useState<Pos>(() => parseHash(location.hash));
  const [returnTo, setReturnTo] = useState<Pos | null>(null);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [sources, setSources] = useState(false);
  const [full, setFull] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [overlayEl, setOverlayEl] = useState<HTMLDivElement | null>(null);
  const {ref: viewport, scale} = useStageScale();
  const channel = useRef<BroadcastChannel | null>(null);

  const scene = sceneAt(pos);
  const sceneEl = useRef<HTMLElement>(null);
  const previousScene = useRef<string | null>(null);

  // Beim Zurückblättern bereits erreichte Schritte ohne erneuten Aufbau zeigen.
  // Die kurze Überblendung der Szene selbst bleibt erhalten.
  useLayoutEffect(() => {
    if (previousScene.current !== scene.id && pos.step > 0) {
      const content = sceneEl.current?.firstElementChild;
      content?.getAnimations({subtree: true}).forEach(animation => animation.finish());
    }
    previousScene.current = scene.id;
  }, [scene.id, pos.step]);

  const go = useCallback((p: Pos) => {
    setPos(cur => {
      if (cur.kind === 'main' && p.kind === 'backup') setReturnTo(cur);
      if (p.kind === 'main') setReturnTo(null);
      return samePos(cur, p) ? cur : p;
    });
  }, []);

  const forward = useCallback(() => {
    setPos(cur => {
      const n = next(cur);
      if (cur.kind === 'main' && cur.index === 0 && n !== cur) setRunning(r => r || true); // Timer startet beim ersten «Weiter»
      return n;
    });
  }, []);
  const back = useCallback(() => setPos(cur => prev(cur)), []);

  const navigateHref = useCallback((href: string) => {
    const p = hrefToPos(href);
    if (p) { setOverview(false); setSources(false); go(p); }
  }, [go]);

  const toggleFull = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* Vollbild nicht erlaubt: Chrome bleibt sichtbar */ }
  }, []);

  // Hash ↔ Position
  useEffect(() => {
    const h = toHash(pos);
    if (location.hash !== h) history.replaceState(null, '', h);
  }, [pos]);
  useEffect(() => {
    const onHash = () => go(parseHash(location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [go]);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(preference.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  // Vollbild
  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Timer
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  // Presenter-Fenster: Hauptfenster führt den Zustand
  const latest = useRef({pos, elapsed, running});
  latest.current = {pos, elapsed, running};
  useEffect(() => {
    const c = new BroadcastChannel(CHANNEL);
    channel.current = c;
    c.onmessage = (e: MessageEvent<Msg>) => {
      const m = e.data;
      if (m.t === 'hello') c.postMessage({t: 'state', ...latest.current} satisfies Msg);
      if (m.t === 'nav') navigateHref(m.href);
      if (m.t === 'cmd') {
        if (m.cmd === 'next') forward();
        if (m.cmd === 'prev') back();
        if (m.cmd === 'timer') setRunning(r => !r);
        if (m.cmd === 'reset') { setRunning(false); setElapsed(0); }
      }
    };
    return () => c.close();
  }, [forward, back, navigateHref]);
  useEffect(() => {
    channel.current?.postMessage({t: 'state', pos, elapsed, running} satisfies Msg);
  }, [pos, elapsed, running]);

  // Tastatur
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable) {
        if (e.key === 'Escape') { el.blur(); e.preventDefault(); }
        return;
      }
      if (e.key === 'Escape') {
        if (sources) setSources(false);
        else if (overview) setOverview(false);
        else if (notes) setNotes(false);
        return;
      }
      if (overview || sources || e.altKey || e.ctrlKey || e.metaKey) return;
      const onControl = el.tagName === 'BUTTON' || el.tagName === 'A';
      switch (e.key) {
        case 'ArrowRight': case 'PageDown': e.preventDefault(); forward(); break;
        case ' ': if (onControl) return; e.preventDefault(); forward(); break;
        case 'ArrowLeft': case 'PageUp': e.preventDefault(); back(); break;
        case 'Home': e.preventDefault(); go(first(pos.kind)); break;
        case 'End': e.preventDefault(); go(last(pos.kind)); break;
        case 'f': case 'F': e.preventDefault(); void toggleFull(); break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sources, overview, notes, pos.kind, forward, back, go, toggleFull]);

  const Scene = sceneComponent(scene.id);
  const returnScene = returnTo ? sceneAt(returnTo) : null;

  return (
    <ReducedMotion.Provider value={reduced}>
      <Navigate.Provider value={navigateHref}>
        <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
          <div className={`app ${full ? 'is-full' : ''} ${reduced ? 'reduced' : ''}`} data-theme={scene.theme}>
            {!full && <TopBar reduced={reduced} onMotion={() => setReduced(r => !r)} notes={notes} onNotes={() => setNotes(n => !n)} full={full} onFull={toggleFull}/>}
            {!full && <Rail current={pos.kind === 'main' ? scene.chapter : null} onChapter={id => go({kind: 'main', index: MAIN_SCENES.findIndex(s => s.chapter === id), step: 0})}/>}
            <main className="viewport" ref={viewport}>
              <div className="stage-box" style={{width: 960 * scale, height: 540 * scale}}>
                <div className="stage" style={{transform: `scale(${scale})`}}>
                  <StageOverlay.Provider value={overlayEl}>
                    <motion.section
                      ref={sceneEl} key={scene.id} className="scene" data-scene={scene.id} aria-label={scene.title}
                      initial={reduced ? false : {opacity: 0}} animate={{opacity: 1}}
                      transition={{duration: reduced ? 0 : 0.3, ease: [0.22, 0.7, 0.24, 1]}}
                    >
                      <Scene scene={scene} step={pos.step}/>
                    </motion.section>
                  </StageOverlay.Provider>
                  <div className="stage-overlay" ref={setOverlayEl}/>
                </div>
              </div>
            </main>
            <BottomBar
              pos={pos} full={full}
              onOverview={() => setOverview(true)} onSources={() => setSources(true)}
              onBack={back} onNext={forward}
              onJump={i => go({kind: 'main', index: i, step: 0})}
              returnLabel={returnScene ? `Zurück zu Szene ${returnScene.label}` : null}
              onReturn={() => returnTo && go(returnTo)}
            />
            {notes && (
              <Notes
                pos={pos} elapsed={elapsed} running={running}
                onToggleTimer={() => setRunning(r => !r)} onResetTimer={() => { setRunning(false); setElapsed(0); }}
                onClose={() => setNotes(false)}
                onPresenter={() => window.open(`${location.pathname}?presenter=1${toHash(pos)}`, 'caleira-presenter', 'width=1100,height=800')}
              />
            )}
            {overview && <Overview pos={pos} onJump={i => { setOverview(false); go({kind: 'main', index: i, step: 0}); }} onClose={() => setOverview(false)}/>}
            {sources && <Sources onBackup={i => { setSources(false); go({kind: 'backup', index: i, step: 0}); }} onClose={() => setSources(false)}/>}
          </div>
        </MotionConfig>
      </Navigate.Provider>
    </ReducedMotion.Provider>
  );
}
