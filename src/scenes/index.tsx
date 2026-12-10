import type {ComponentType} from 'react';
import type {DemoCue as DemoData, SceneBase} from '../content/scenes.de';
import {DemoCue} from '../components/DemoCue';
import {KickerTitle} from '../components/ui';
import {B1, B2, B3, B4, B5, B6, B7, B8, B9} from './Backups';
import Scene01 from './Scene01';
import Scene02 from './Scene02';
import Scene03 from './Scene03';
import Scene04 from './Scene04';
import Scene05 from './Scene05';
import Scene06 from './Scene06';
import Scene08 from './Scene08';
import Scene10 from './Scene10';
import Scene11 from './Scene11';
import Scene13 from './Scene13';
import Scene14 from './Scene14';
import Scene16 from './Scene16';
import Scene17 from './Scene17';
import Scene18 from './Scene18';
import Scene19 from './Scene19';
import Scene20 from './Scene20';
import Scene21 from './Scene21';
import Scene22 from './Scene22';

export interface SceneProps { scene: SceneBase; step: number }

function DemoScene({scene}: SceneProps) {
  return <DemoCue scene={scene} cue={scene.body as DemoData}/>;
}

/** Rückfall, falls eine Szene keine Komponente hat. */
function Placeholder({scene}: SceneProps) {
  return (
    <div className="scene-pad">
      <KickerTitle kicker={scene.kicker} title={scene.title} pills={scene.pills}/>
      <p className="caption placeholder-note">Für diese Szene gibt es noch kein Layout.</p>
    </div>
  );
}

const REGISTRY: Record<string, ComponentType<SceneProps>> = {
  'scene-1': Scene01,
  'scene-2': Scene02,
  'scene-3': Scene03,
  'scene-4': Scene04,
  'scene-5': Scene05,
  'scene-6': Scene06,
  'scene-7': DemoScene,
  'scene-8': Scene08,
  'scene-10': Scene10,
  'scene-11': Scene11,
  'scene-13': Scene13,
  'scene-14': Scene14,
  'scene-16': Scene16,
  'scene-17': Scene17,
  'scene-18': Scene18,
  'scene-19': Scene19,
  'scene-20': Scene20,
  'scene-21': Scene21,
  'scene-22': Scene22,
  'scene-9': DemoScene,
  'scene-12': DemoScene,
  'scene-15': DemoScene,
  'backup-1': B1,
  'backup-2': B2,
  'backup-3': B3,
  'backup-4': B4,
  'backup-5': B5,
  'backup-6': B6,
  'backup-7': B7,
  'backup-8': B8,
  'backup-9': B9,
};

export const sceneComponent = (id: string): ComponentType<SceneProps> => REGISTRY[id] ?? Placeholder;
