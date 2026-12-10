import {Fragment, useContext} from 'react';
import {BACKUP_SCENES, type SceneBase} from '../content/scenes.de';
import {Navigate} from '../lib/util';

// Text mit Szenen-Links «[Szene 18](#scene-18)» und Annahmen «{A:17 %|#backup-7}».
const TOKEN = /\[([^\]]+)\]\((#(?:scene|backup)-\d+(?:\/\d+)?)\)|\{A:([^|}]+)\|(#(?:scene|backup)-\d+)\}/g;

export const hasMarkup = (text: string) => text.includes('{A:') || /\]\(#/.test(text);

/** true, wenn die Szene mindestens eine Annahme-Markierung enthält (dann gehört die Legende in den Caption-Bereich). */
export const usesAssumptions = (scene: SceneBase) => JSON.stringify(scene.body).includes('{A:');

/** Klartext ohne Markierungen (für Titel-Attribute, PDF-Textsuche usw.). */
export const plain = (text: string) => text.replace(TOKEN, (_m, l1, _h1, l2) => l1 ?? l2);

function backupLabel(href: string) {
  const b = BACKUP_SCENES.find(s => `#${s.id}` === href);
  return b ? `${b.label} · ${b.title}` : href;
}

export function Rich({text}: {text: string}) {
  const navigate = useContext(Navigate);
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      parts.push(<a key={m.index} className="rich-link" href={href} onClick={e => { e.preventDefault(); navigate(href); }}>{m[1]}</a>);
    } else {
      const href = m[4];
      parts.push(
        <a key={m.index} className={`assumption ${m[3].length <= 24 ? 'is-short' : ''}`} href={href} title={`Annahme, Herleitung: ${backupLabel(href)}`}
          onClick={e => { e.preventDefault(); e.stopPropagation(); navigate(href); }}>
          {m[3]}<sup className="assumption-mark" aria-label="Annahme">A</sup>
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

/** Absätze (getrennt durch Leerzeile) mit Links. */
export function RichParas({text, className = 'body'}: {text: string; className?: string}) {
  return <>{text.split(/\n\s*\n/).map((p, i) => <p key={i} className={className}><Rich text={p}/></p>)}</>;
}
