# Abschlussbericht · Redesign Caleira PartnerConnect

Stand 08.12.2026, Branch `redesign` (Fork `JoshBon/calanda-partnerconnect`), gepusht.

## Was fertig ist

| Phase | Inhalt | Commit |
|---|---|---|
| 0 | Shell-Audit (`docs/SHELL-AUDIT.md`), alle Inhalte aus dem Deck in `src/content/scenes.de.ts`, `EDITING.md`, `REVIEW.md` | `5d5a162` |
| 1 | Neue Shell auf der 960 × 540-Bühne (Chrome, Kapitelleiste, Übersicht, Notizen, Presenter-Fenster, Quellen & Backup), Szenen 1, 2, 6 und die Demo-Szenen 7, 9, 12, 15 | `5d5a162` |
| 2 | Kapitel 1 (Szenen 3, 4) · Kapitel 2 (5) · Kapitel 3 (8, 10, 11) · Kapitel 4 (13, 14, 16) · Kapitel 5 (17–22 mit Nutzenrechner) · Backups B1–B8 | `5e02de8` … `5f7c698` |
| 3 | PDF-Export, E2E-Tests, QA-Skript, README | `8a676ad` |

- **Alle 22 Hauptszenen und 8 Backups** sind gebaut. Jede Szene erzählt sich ohne Klick: «Weiter» geht durch alle Schritte. Umschalter starten im MVP, mit ERP online und ohne KI. Klicks in der Szene wechseln sie nie.
- **Presenter:** Notiz-Schublade und separates Fenster zeigen Szene, Schritt, nächste Szene, Kernaussage, Script, Sprechblock, Budget, verstrichene und verbleibende Zeit (Total 30:00). Die Synchronisation läuft in beide Richtungen.
- **Annahmen:** 20 «A»-Marker sind gesetzt und mit B4–B8 verlinkt. Wo Marker vorkommen, steht die Legende «A = Annahme, Herleitung im Anhang».
- **PDF:** `public/Caleira_PartnerConnect_Pitch.pdf` mit 35 Seiten à 1920 × 1080, Vektortext. Verlinkt im Modal «Quellen & Backup».

## QA-Ergebnisse

| Prüfung | Ergebnis | Wie |
|---|---|---|
| Kontrast aller Text/Hintergrund-Paare | bestanden; tiefster Wert **4,89 : 1** (≥ 4,5 gefordert) | `npm run qa`, alle 35 Seiten |
| Schrift ≥ 11 px auf der Bühne | bestanden, 0 Funde | `npm run qa` |
| Kein Überlauf (Fallback-Schrift system-ui) | bestanden auf allen 35 Seiten; Chrome ohne Scrollen bei 1920×1080, 1366×768, 1280×800 | `npm run qa` |
| Keine Hex-Farben in `src/` | 0 Funde | `npm run qa` (grep) |
| Tastatur durch alle 22 Szenen und Schritte, vor und zurück | bestanden (73 Schritte je Richtung, gleiche Reihenfolge, keine Konsolenfehler) | `npm run test:e2e` |
| Presenter-Sync, Timer 30:00 | bestanden, in beide Richtungen | `npm run test:e2e` |
| Nutzenrechner | bestanden; 5 Unit-Tests (17 %, 34, CHF 1’230 / 1’060 / 1’400, CHF 1’450 / 2’900, 50 % → 20 %, 80 % → 11 %) und 1 E2E-Test | `npm test`, `npm run test:e2e` |
| PDF Seite für Seite | 35 Seiten erzeugt und als Bilder durchgesehen; kein Abschneiden, Themes stimmen | `npm run export:pdf` |
| Offline-Build | bestanden; keine Anfrage an fremde Hosts (Szenen, Backups, Presenter), keine CDN-Verweise in `dist/` | `npm run test:e2e` |

Insgesamt: 12 Unit-Tests und 7 E2E-Tests, alle grün.

## Was das Team in `REVIEW.md` entscheiden muss

1. **Titel:** Satztitel für die Szenen 8, 9, 10, 11, 12, 13, 15 sind Vorschläge (§2).
2. **Annahmen:** Für drei Werte fehlt die Herleitung im Anhang: 6. August, Kontrollgruppe 10 %, 100 Pilotfälle (§3).
3. **Widersprüche im Deck, nicht entschieden:** Enterprise-Basispreis USD 100 bzw. 125 (am 10.12.2026 auf «175 statt 125» vereinheitlicht); «Verkaufsabschlüsse» oder «Verkaufschancen»; «Kunden» in Szene 10; Kanäle in Szene 4 (§4).
4. **Zeiten:** Alle Szenenzeiten ausser Maiks Block sind geschätzt (§6).
5. **Gestaltung:** Umsetzungsentscheide aus Phase 1 und 2, unter anderem der ergänzte Kicker «Grundsatz» in Szene 17, die Monatskriterien in einer Schublade in Szene 19 und B2/B3 mit einem Schritt pro Stufe (§9–11).
6. **Nachts ohne Rückfrage entschieden:** Inhalt des PDF, PDF im Repo, Test-Browser, Schriften (§12).

## Was ich nicht tun konnte

- **Vercel-Vorschau:** Der Fork ist nicht mit Vercel verbunden. Ich habe weder einen PR an `mabehere/calanda-partnerconnect` geöffnet noch nach Rechten gefragt, weil das nach aussen geht. Bitte selbst entscheiden: Draft-PR oder Push-Rechte von Maik.
- **Aptos und Calibri:** Auf diesem Mac nicht installiert, darum nicht direkt getestet. Die Prüfung lief mit der breiteren Fallback-Schrift. Auf dem Präsentations-PC bitte einmal `npm run qa` und `npm run test:e2e` laufen lassen.
- **Chrome und Edge:** nicht installiert. Getestet wurde mit Playwright-Chromium (gleiche Engine).
- **Prototyp:** `public/prototype/index.html` ist nur verlinkt und wurde nicht geprüft oder verändert. Ob es die aktuelle Version von Vivienne ist, muss das Team bestätigen.
