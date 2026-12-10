# Caleira PartnerConnect · Abnahme vom 09.12.2026

Pitch am 10.12.2026 · Super Trooper für die Geschäftsleitung von Caleira

## Lokaler Betrieb

[Präsentation öffnen](http://127.0.0.1:4173/#scene-1) · [Druckansicht](http://127.0.0.1:4173/?print=1) · [PDF](../public/Caleira_PartnerConnect_Pitch.pdf)

Die Vorschau läuft auf dem Präsentationsrechner über 127.0.0.1. Für einen Neustart im Projektordner bei bereits installiertem Node und vorhandenen Paketen `npm run preview -- --port 4173 --strictPort` ausführen. Das Terminal während des Vortrags offen lassen. Der gebaute Ordner `dist` enthält die Präsentation, das Bild, den eigenständigen Prototyp und das PDF. Offline bedeutet Betrieb mit lokalem HTTP-Server. Externe Quellen benötigen Internet. Zum Verteilen des Ordners einen Webserver mit dist als Wurzel verwenden.

Mit ← und → durch die Schritte gehen. F wechselt das Vollbild. Für zwei Bildschirme zuerst die Sprechernotizen und darin das separate Presenter-Fenster öffnen, dieses auf den zweiten Bildschirm ziehen und im Hauptfenster F drücken. Nur ein Hauptfenster pro Browserprofil offen halten, da der bestehende BroadcastChannel gemeinsam genutzt wird. Der Timer startet beim ersten Weiter vom Titel. Die Demo öffnet jeweils ein separates Fenster oder Tab.

## Ausgangsstand und Schutz

Lokaler Branch final-pitch-polish, anfangs sauber und identisch mit motion-polish und origin/motion-polish bei 90da9c31c2e7c89a42abacd28fa4d5a13e3fa608. Archiv im ignorierten Arbeitsordner tmp/caleira-90da9c3.zip. Die beiden Vercel-Ansichten waren über den Webzugriff nicht abrufbar. Als Vergleich diente der lokal gebaute Originalstand. Kein Push, kein Deployment, keine Änderungen im separaten CRM-Arbeitsbereich.

- Git-Diff gegen motion-polish ohne Änderungen in src/content, src/lib, public/prototype, docs/design-system, package.json und package-lock.json. Keine neue Laufzeitabhängigkeit.
- SHA-256 von src/content/scenes.de.ts vor und nach der Bearbeitung identisch, 5D8EDAE13CDCC09F24A4B9312B151D4A28EA5605F62EC618649686F7F8D616DF.
- Der vollständige DOM-Text aller 36 Druckseiten ist mit dem vor der Bearbeitung gerenderten Stand zeichenidentisch. Zusätzlich stimmen 216 Textaufnahmen aus Haupt- und Backup-Schritten, Sprechernotizen, Schubladen, Freigaben, Umschaltern, Systemdetails und Quellen mit dem separat gebauten Originalarchiv überein. Die PDF-Render für Titel, Abschluss und alle Backup-Seiten sind pixelgleich mit der vorherigen Abnahmefassung. Sprechtexte, Berechnungen und Schrittfolgen stammen weiterhin aus den Originaldateien.
- Das PDF enthält wie bisher die Endstände und B1–B9, für B2 und B3 jede Stufe einzeln. Es bildet keine geöffneten Drawer, Presenter-Notizen oder manuell gewählten Alternativzustände ab. Für diese die lokale Webversion verwenden.

## Visuelle Entscheidungen

Die 960 × 540 grosse Bühne skaliert proportional. Georgia trägt Titel, Aptos mit den vorhandenen Fallbacks die Beschriftungen und Zahlen. Leseflächen bleiben cremefarben, Sand gruppiert zusammengehörige Inhalte. Russ setzt Entscheidung und Demo ab. Glut markiert aktuelle Werte, Amber die wichtigsten Zahlen auf dunklem Grund. Die Stufenfarben behalten ihre fachliche Zuordnung.

| Szenen | Ausarbeitung |
|---|---|
| 1 und 22 | Gemeinsame Ofenaufnahme rechts, eigener Satzspiegel für Team bzw. Beschlüsse. Einmalige Annäherung um 3,5 Prozent und lokal begrenzte Glut, danach still. |
| 2 | Der aktuell besprochene Wert erhält einen dunklen Hintergrund. Beim Zielkonflikt kehren die drei Zahlen zur gemeinsamen Übersicht zurück. |
| 3 und 17 | Durchgezogene oder gestrichelte SVG-Pfeile nach Ausbaustufe, animierte Zuordnung der Daten zum führenden System. |
| 4 | Verbundene Stationen, Ring für die aktuelle Position, gemeinsame Linie für die Nachweise und direkte Journey-Sprünge. |
| 5 | Studie mit Quellenblock, Praxisbeispiel auf Sand, Ziele als separate Zahlenzeile. |
| 6, 11 und 14 | Prozesslinien, aktueller Schritt, Beschreibungen mit 15,5 statt 14 und Rollen mit 14 statt 11 Bühnenpixeln, Messpunkte und Ausnahmen. Beim ERP-Ausfall ist die betroffene Übergabe hervorgehoben. |
| 7, 9, 12 und 15 | Drei nummerierte Demoabschnitte mit je einer eigenen SVG-Zeichnung zu den vorhandenen Stationen und klar sichtbarem Einstieg in den separaten CRM-Prototyp. |
| 8, 10 und 13 | Regelraster mit Zeitachse, abgestufte Flächen für Problem, Lösung und Ziel. Die beiden Balken beginnen bei null und stehen im Verhältnis 38 zu 96 bzw. 17 zu 35. Die Längen stammen direkt aus den vorhandenen Textwerten. |
| 16 | Pilotwerte und KI-Umschaltung getrennt von den vier Prüffeldern. |
| 18 | Je Zeile zwei Balken mit gemeinsamer Null und dem grösseren der beiden Werte als Maximum. Nur innerhalb der Zeile vergleichen. Rechner und Resultate optisch getrennt. |
| 19 | Gestaffelte Monatsfolge, Öffnungssymbol an jedem Monat, markierter Freigabepunkt und unveränderte Details. |
| 20 und 21 | Tabellarische Ziffern, dunkle Summenzeilen, gegliederte Risiken mit betonter Massnahme und bündiger Zuständigkeit. |

Motion nutzt die bestehende Bibliothek, CSS und SVG. Szenen blenden in 300 ms ein, Elemente in 380 ms, Gruppen meist mit 80 ms Abstand. Linien benötigen 500 ms, Balken 680 ms, Zähler 700 ms und Detailansichten 250 ms. Der Bildausklang dauert maximal 2,6 Sekunden. Keine Endlosschleifen oder automatischen Szenenwechsel. Der Systemwechsel zu reduzierter Bewegung wird auch während der Sitzung berücksichtigt.

## Prüfergebnisse

| Prüfung | Ergebnis |
|---|---|
| TypeScript und Vite | Produktionsbuild erfolgreich |
| Vitest | 12 von 12 bestanden |
| Playwright Chromium | 16 von 16 bestanden. Neue Tests messen die Balkenverhältnisse und prüfen die Rückkehr zu bereits gezeigten Werten und Risiken. Der Testserver wird im Testprozess gestartet und geschlossen, da die frühere Windows-Shell den Testport nach dem Lauf blockierte. |
| Layout | Alle 73 Hauptschritte sowie die Schritte der neun Backups in 1920 × 1080, 1366 × 768 und 1280 × 800 geprüft. Keine Übertritte der sichtbaren Textgrenzen über die Bühne festgestellt. |
| Visuelle Prüfung | Alle 22 Hauptszenen vor und nach der Bearbeitung als Übersicht, ausgewählte Live-Ansichten und alle 36 exportierten PDF-Seiten als Poppler-Render geprüft. |
| Projekt-QA | 36 Seiten bestanden. Kleinster gemessener Textkontrast 4,89 zu 1 in der Druckansicht. Keine neuen Hex-Farben im Quellcode. |
| Bedienung | Vor/zurück, Reload, Direktsprünge, Kapitel, Touch-Emulation, Vollbild, Motion-Schalter, Systempräferenz, Presenter in beide Richtungen, Notizen, Timer, Fokus und Escape geprüft. |
| Details | Drawer, sechs Monatsfreigaben, Systemzeilen, Risiken, Umschalter, Rechner und Reset, interne Verweise, PDF-Abruf und alle vier CRM-Öffnungen geprüft. Der Prototyp ergänzt selbst #website. |
| Offline | Durchlauf mit blockierten externen Anfragen über lokalen Server einschliesslich B9 und Presenter bestanden. |
| Bewegung | Chromium headless in Full HD. Alle 73 Schritte vor und zurück mit identischen Endzuständen. Im isolierten Lauf lagen Median und 95. Perzentil bei 16,7 und 16,8 ms. Ein Intervall von 4’597 dauerte länger als 50 ms. Unter paralleler Testlast waren es 14 von 4’460. Keine beobachteten JavaScript-Laufzeitfehler. |
| Git | git diff --check bestanden. PDF in public und dist identisch. |

Die Zeitmessung ist ein Browserwert und keine Garantie für den Beamer. Physische Projektion, reale Mehrbildschirmkonfiguration, andere Browser und externe Quellseiten wurden nicht verifiziert. Für die Generalprobe insbesondere die kleinsten Beschriftungen in 16 und 18–21 aus der letzten Reihe beurteilen. Der Präsentationsrechner sollte die vorgesehenen Schriften besitzen.

Zur Wiederholung nach der Installation der Abhängigkeiten und des Playwright-Browsers zuerst npm test und npm run test:e2e ausführen, danach npm run qa und npm run export:pdf. In diesem Arbeitsverzeichnis liegt der Testbrowser lokal. Dafür in PowerShell vor den Tests `$env:PLAYWRIGHT_BROWSERS_PATH="$PWD/tmp/pw"` setzen.

## Skill-Nachweis

Lokaler Stand der [Maik AI Skill Library](https://github.com/mabehere/maik-ai-skills) bei 035c4a1. Die fünf Bibliothekseinträge sind in registry/active.json freigegeben. Projektquellen waren docs/design-system/README.md, tokens.md und tokens.css sowie die vorhandene HTML-Implementierung. Die Vorgaben zum Kürzen oder Umformulieren von Folien entfielen wegen des Inhaltsschutzes. Die Standards quality-standards/html.md und motion.md wurden für die interaktive Präsentation angewandt. Kein Video, Audio oder 3D.

| Geladener Skill | Quelle und Stand | Beitrag und Prüfung |
|---|---|---|
| maik-skill-router | mabehere/maik-ai-skills 1.0.0 | Auswahl für HTML und Motion, Freigaben geprüft |
| maik-slides | mabehere/maik-ai-skills 1.0.0 | Leserichtung, Belege, Rendering aller Hauptszenen |
| maik-motion | mabehere/maik-ai-skills 1.0.0 | Bildausschnitt, Licht, Timing und ruhender Schlusszustand |
| design-principles | zstvns/design-skills 1.12.0, d612aa9 | Hierarchie, Reduktion gleichförmiger Karten, Vorher-Nachher-Prüfung |
| fixing-accessibility | ibelick/skills aa3806d | Fokus nach Dialogen, reduzierte Bewegung und Tastaturtests |
| imagegen | integrierter Systemskill, Stand 08.12.2026 | Fiktives Ofenmotiv über das integrierte Bildwerkzeug, keine Produktfotografie. Datei public/media/kaminofen.png |
| pdf | OpenAI Primary Runtime 26.1123.11515 | Chromium-Druckausgabe, Seitenprüfung und Poppler-Render |

### Verwendeter Bildprompt

Vertical 4:5 full-bleed editorial architectural photograph for a premium Swiss fireplace maker. A single tall modern cylindrical matte graphite wood burning stove, front three-quarter view, with a graceful curved glass window framing bright, sharply detailed natural amber flames above real charred logs and red glowing coals, slender stovepipe exits the top of frame. Stove centered slightly right, filling 68% width of photograph, fire at mid height. Quiet shadowy warm charcoal limewashed wall behind, subdued raking light from right on textured plaster, dark stone hearth floor with a little fire reflection. Low key cinematic sensuous material study, subtle film grain, rich realistic blacks, beautifully lit metal edges. No lettering, logos, people, furniture or props.
