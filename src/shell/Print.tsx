// Druckansicht (?print=1): jede Szene als eigene Seite 1920 × 1080, ohne Chrome und ohne Animation.
// Grundlage für npm run export:pdf. Hauptszenen im Endzustand, danach die Backups.
import {BACKUP_SCENES, MAIN_SCENES, type SceneBase} from '../content/scenes.de';
import {Navigate, ReducedMotion} from '../lib/util';
import {sceneComponent} from '../scenes';

/** B2 und B3 zeigen je Schritt eine andere Stufe: dort eine Seite pro Schritt (siehe REVIEW.md). */
const ALL_STEPS = new Set(['backup-2', 'backup-3']);

export const PRINT_PAGES: {scene: SceneBase; step: number}[] = [
  ...MAIN_SCENES.map(scene => ({scene, step: scene.steps.length - 1})),
  ...BACKUP_SCENES.flatMap(scene => ALL_STEPS.has(scene.id)
    ? scene.steps.map((_, step) => ({scene, step}))
    : [{scene, step: scene.steps.length - 1}]),
];

export default function Print() {
  return (
    <ReducedMotion.Provider value={true}>
      <Navigate.Provider value={() => {}}>
        <div className="print reduced">
          {PRINT_PAGES.map(({scene, step}) => {
            const Scene = sceneComponent(scene.id);
            return (
              <section key={`${scene.id}/${step}`} className="print-page" data-theme={scene.theme} data-scene={scene.id}>
                <div className="stage print-stage"><div className="scene"><Scene scene={scene} step={step}/></div></div>
              </section>
            );
          })}
        </div>
      </Navigate.Provider>
    </ReducedMotion.Provider>
  );
}
