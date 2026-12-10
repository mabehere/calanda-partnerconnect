# Inhalte ändern (ohne Programmierkenntnisse)

Alle Texte, Zahlen, Sprechernotizen, Zeiten und Stufen stehen in **einer Datei**:
`src/content/scenes.de.ts`. Layout-Dateien musst du nie anfassen.

## So gehst du vor

1. Datei auf GitHub öffnen → Stift-Symbol (Bearbeiten). Oder lokal in VS Code.
2. Mit Ctrl+F / Cmd+F nach dem Text suchen, den du ändern willst.
3. Nur den Text **zwischen den Anführungszeichen** `'…'` ändern. Komma, Klammern und Anführungszeichen stehen lassen.
4. Speichern / «Commit changes». Vercel baut nach ein bis zwei Minuten eine neue Vorschau.

Jede Szene beginnt mit `export const s05 = scene({` (Szene 5) bzw. `b6` (Backup B6).

## Einen Text ändern

```ts
title: 'Schnelle Antworten stärken Ihre Partnergewinnung',
```
→ Titel ändern, max. ca. 55 Zeichen, eine Zeile.

Ein Apostroph im Text braucht einen Backslash: `'Marco\'s'`. (Besser: typografisches ’ verwenden, das braucht keinen.)

## Eine Zahl ändern

Zahlen sind Text. Schweizer Schreibweise: `CHF 145’000` (Apostroph ’), `35 %` mit Leerzeichen, `AT` = Arbeitstage.

**Annahmen** (eigene Werte, nicht aus dem Case) sind so markiert:
```ts
'{A:17 %|#backup-7}'
```
`17 %` ist der angezeigte Wert, `#backup-7` die Anhang-Szene mit der Herleitung. Wert ändern = nur `17 %` ändern. Bei neuen Annahmen dieselbe Schreibweise verwenden; die Legende «A = Annahme» erscheint dann automatisch.

Ändert sich eine Zahl, die auch im Anhang (B4–B8), in den Notizen oder im Rechner steht, bitte **überall** ändern (Ctrl+F nach der alten Zahl) und in `REVIEW.md` vermerken.

## Eine Sprechernotiz ändern

```ts
notes: {
  kernaussage: 'Eine Zeile, die hängen bleiben soll.',
  script: 'Sprechtext. Leerzeile = neuer Absatz.',
},
```
Link auf eine andere Szene im Text: `[Szene 18](#scene-18)` oder `[B6](#backup-6)`.

## Zeit oder Sprecher:in ändern

```ts
timing: { seconds: 75, estimated: true }, speaker: 'Sila',
```
Sekunden ändern. Die Blocksummen oben in `SPEAKER_BLOCKS` müssen weiter stimmen (Total 30:00); `npm test` prüft das.

## Prototyp-Link

`PROTOTYPE_URL` oben in der Datei. Der Prototyp selbst liegt als eigene Datei in `public/prototype/index.html` und wird dort einfach ersetzt.

## Prüfen

`npm test` (Zeiten, Sprechblöcke, Annahmen, Navigation) und `npm run build`. Wenn beides grün ist, ist die Datei gültig.
