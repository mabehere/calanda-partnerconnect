import {s10} from '../content/scenes.de';
import {Psg} from './Psg';
import type {SceneProps} from './index';

export default function Scene10({step}: SceneProps) {
  return <Psg scene={s10} body={s10.body} step={step}/>;
}
