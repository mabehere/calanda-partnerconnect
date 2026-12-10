import {s13} from '../content/scenes.de';
import {Psg} from './Psg';
import type {SceneProps} from './index';

export default function Scene13({step}: SceneProps) {
  return <Psg scene={s13} body={s13.body} step={step}/>;
}
