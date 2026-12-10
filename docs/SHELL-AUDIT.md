# Shell-Audit (Phase 0)

Stand: Branch `redesign`, 08.12.2026. Ziel: Shell behalten, Inhalt und Design ersetzen.

## Wo der Shell heute liegt

Fast der ganze Shell steckt in **einer Datei, `src/App.tsx`** (17 KB, minifiziert geschrieben):

| Teil | Ort in `src/App.tsx` | Entscheid |
|---|---|---|
| Szenen-Engine: `getScene()`, `go()`, Hash `#scene-N`, `hashchange` | Zeilen 13–16 | **Behalten**, erweitern (siehe Lücken) |
| Tastatur-Handler (→, Space, ←, Esc, Fokusfalle in Overlays) | `useEffect` keydown | **Behalten**, erweitern |
| Timer und `BroadcastChannel('caleira-presenter')` | `useEffect` timer/channel | **Behalten** |
| Presenter-Fenster (`?presenter=1`) | `if(presenter) return …` | **Behalten**, neu stylen, Inhalte ergänzen |
| Oberleiste (Marke, «PartnerConnect / Management Pitch», Motion, Notizen, Vollbild) | `<header className="topbar">` | **Neu stylen** |
| Kapitel-Leiste links | `<aside className="side-rail">` + `acts` | **Neu stylen**, Kapitel aus `CHAPTERS` |
| Fussleiste (Kapitelübersicht, Zähler, Segmente, Quellen & Backup, Zurück/Weiter) | `<footer className="footer">` | **Neu stylen** |
| Kapitelübersicht (Overlay-Raster mit Zeitbudget) | `{chapters&&…}` | **Neu stylen** |
| Notiz-Schublade mit Timer | `{notes&&<aside className="notes-panel">}` | **Neu stylen**, Kernaussage/Script trennen |
| Modal «Quellen & Backup» | `{source&&…}` | **Neu stylen**, Inhalt aus `SOURCES`, `AI_DISCLOSURE`, `DOWNLOADS`, Links auf B1–B8 |
| Motion-Schalter + `prefers-reduced-motion` | `reduced` State, Klasse `.reduced` | **Behalten** |
| Szenenwechsel mit Framer Motion (`AnimatePresence`) | `<main>` | **Behalten**, Dauer ≤ 300 ms |
| Inline-Szenen `Network`, `Baseline`, `Friction`, `Vision`, `Finale`, Hero | unten in `App.tsx` | **Löschen** |

Weitere Dateien:

| Datei | Entscheid |
|---|---|
| `src/main.tsx` | Behalten; `@fontsource`-Imports (Manrope, Bodoni Moda) **löschen**, `docs/design-system/tokens.css` importieren |
| `src/styles.css` (47 KB, alte Farben, `@import "tailwindcss"` nur als Preflight, keine Tailwind-Klassen im Einsatz) | **Ersetzen** durch neue Styles nur mit `var(--…)` |
| `src/content/scenes.ts`, `src/data/case.ts` | **Löschen** (ersetzt durch `src/content/scenes.de.ts`) |
| `src/components/*` (Journey, ThreeWorld, Demos, Partner, BusinessCase, Details) | **Löschen** (alte Szenen, Three.js-Ofen, Marco-Figur) |
| `src/lib/business.ts`, `demo.ts` + Tests | **Löschen**; neuer Rechner `src/lib/calculator.ts` + Tests in Phase 2 |
| `scripts/export.mjs`, `pdf_export.py` (reportlab, rendert nicht die App) | **Ersetzen** durch `npm run export:pdf` mit Playwright |
| `scripts/documentation.mjs`, `backups.mjs`, `screenshots.mjs`, `media-qa.mjs`, `pdf_qa.py`, Ordner `output/` | **Löschen** (hängen an alten Inhalten) |
| `public/downloads/*`, `public/media/caleira-customer-journey.mp4`, `glass-damage.svg`, `produktdaten-demo.txt` | **Löschen** (alte Inhalte) |
| `video/` (Remotion-Film) | **Löschen** samt Remotion-Abhängigkeiten, ausser das Team will den alten Film behalten (Frage in REVIEW.md) |
| `tests/pitch.spec.ts` | In Phase 3 **neu schreiben** |
| `package.json` | Abhängigkeiten **entfernen**: `@fontsource/*`, `three`, `@react-three/*`, `remotion`, `@remotion/*`, `@types/three`, `zustand` (ungenutzt), `tailwindcss`, `@tailwindcss/vite`. Keine neuen. Behalten: React, Vite, `motion`, `lucide-react`, Vitest, Playwright. `gsap` ebenfalls entfernt (Hochzählen der Zahlen läuft mit 20 Zeilen eigenem Code). Umgesetzt in Phase 1. |

## Lücken im Shell, die Phase 1 schliesst

1. **Keine Schritte innerhalb einer Szene.** Neu: URL `#scene-6/3` (Szene/Schritt). «Weiter» geht zuerst durch `steps`, dann zur nächsten Szene; «Zurück» umgekehrt (landet auf dem letzten Schritt der vorigen Szene).
2. **Szenenzahl fest verdrahtet** (`18`, `19`, `/ 19`). Neu: aus `MAIN_SCENES.length`.
3. **Keine Backup-Routen.** Neu: `#backup-N`, nicht im Fortschrittsbalken.
4. **Tasten fehlen:** PageDown/PageUp, Home/End, F (Vollbild). Esc schliesst heute alles auf einmal; neu nur das oberste Overlay. Fokus kehrt nach dem Schliessen nicht zurück; Notiz-Schublade hat keine Fokusfalle.
5. **Keine 960 × 540-Bühne.** Inhalte fliessen frei. Neu: feste Bühne, gleichmässig skaliert in den Platz neben der Chrome.
6. **Kein Theme-Wechsel.** Neu: `data-theme` am App-Root folgt `scene.theme`.
7. **Presenter-Fenster** zeigt weder Schritt, Restzeit noch nächste Szene sauber; Notizen ohne Kernaussage. Timer-Sync nur in eine Richtung.
8. **Overlays dürfen die Szene nicht ändern:** heute schliesst die Kapitelübersicht über `go()`, das ist korrekt; Quellen-Modal und Notizen ändern nichts. Bleibt so.
9. **Sprechernotizen** enthalten Dev-Pfade (`proof: 'src/components/Details.tsx'`); fallen mit `scenes.ts` weg.
