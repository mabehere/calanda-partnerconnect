import {plain} from './Rich';

// Eigenständige Skala je Zeile, da Tage, Personen und Prozent nicht vergleichbar sind.
export function Comparison({before, after}: {before: string; after: string}) {
  const values = [before, after].map(value => Number.parseFloat(plain(value)));
  const max = Math.max(...values);
  if (!Number.isFinite(max) || max <= 0) return null;
  return (
    <span className="comparison" aria-hidden>
      {values.map((value, i) => <span key={i} style={{width: (value / max * 100) + '%'}}/>)}
    </span>
  );
}
