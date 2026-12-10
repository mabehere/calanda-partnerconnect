import type {Pos} from '../lib/nav';

export const CHANNEL = 'caleira-presenter';

/** Nachrichten zwischen Hauptfenster (führt den Zustand) und Presenter-Fenster. */
export type Msg =
  | {t: 'state'; pos: Pos; elapsed: number; running: boolean}
  | {t: 'hello'}
  | {t: 'nav'; href: string}
  | {t: 'cmd'; cmd: 'next' | 'prev' | 'timer' | 'reset'};
