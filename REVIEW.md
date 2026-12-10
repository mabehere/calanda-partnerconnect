# REVIEW · Offene Punkte für das Team

Stand: Phase 1, 08.12.2026 (Team-Entscheide aus dem Chat eingearbeitet). Quelle: `docs/source/Caleira_Pitch_Redesign.pptx`. Alle Inhalte stehen in `src/content/scenes.de.ts`.
Bitte jeden Punkt abhaken (☐ → ☑) oder in der Gruppe entscheiden. Keine Zahl wurde eigenmächtig geändert.

---

## 1. Angewandte Korrekturen (Tippfehler und Schreibweise)

| ☐ | Szene | Deck (vorher) | Web (jetzt) |
|---|---|---|---|
| ☐ | 8 | Titel «Markting Strategie» | «Acht Wochen vor der Heizsaison melden wir uns» (Vorschlag, siehe 2) |
| ☐ | 8 | Tabellenzeile «Email Versandlogik» | Karte «Versandlogik» |
| ☐ | 10 | «Caleira Mitarbeiter investieren 96 h pro Monat mit manuellen ERP Erfassungen» | «Caleira-Mitarbeitende investieren 96 h pro Monat in manuelle ERP-Erfassungen» (**Wortlaut leicht geändert, bitte bestätigen**) |
| ☐ | 10 | «Wertschöpfende Aktivitäten» | «wertschöpfende Aktivitäten» |
| ☐ | 10 | «Salesforce getriebenes Partnerportal» | «Salesforce-getriebenes Partnerportal» |
| ☐ | 10 | «96h -> 38h*» | «96 h → 38 h» (Sternchen entfällt, Herleitung über Schublade «Methodik & Annahmen» und B6) |
| ☐ | 11 | «Marco  klickt Link im Email und logged sich ein» | «Marco klickt den Link in der E-Mail und meldet sich an» |
| ☐ | 11 | «Partnerportal ladet Katalog» | «Partnerportal lädt Katalog» |
| ☐ | 13 | «(KPI)+ schnellere Bearbeitung» | «(KPI) + schnellere Bearbeitung» |
| ☐ | 14 | «Familie Rusconi meldetSchaden» | «Familie Rusconi meldet Schaden» |
| ☐ | 14 | «automatische Mailmit vorausgefülltem Formular» | «automatische Mail mit vorausgefülltem Formular» |
| ☐ | 4 | Untertitel «Beispielhafter Jahresablauf nach Umsetzung der Ausbaustufen» | ergänzt: «…, kein Zeitplan für das MVP.» (aus den Notizen, laut Auftrag) |
| ☐ | 18 | Notiz «Folie zeigt nur den Nutzen des MVP» | «Die Szene zeigt nur den Nutzen des MVP» |
| ☑ | alle | Gelbe Markierungen | als **Annahme** markiert (gepunktete Linie + hochgestelltes A, Link in den Anhang), siehe 3 |
| ☐ | alle | Notizen-Labels «Notes» / «Sources», URLs im Fliesstext | entfernt; URLs in die Quellenliste verschoben |

Geprüft: kein «ß» im Deck. Tausendertrennzeichen ’ durchgehend.

## 2. Neue Satztitel (Vorschläge, Freigabe offen)

| ☐ | Szene | Titel im Deck | Vorschlag Web |
|---|---|---|---|
| ☐ | 8 | Markting Strategie | Acht Wochen vor der Heizsaison melden wir uns |
| ☐ | 9 | Marketing Demo | So erreicht die Heizsaison-Mail Marco |
| ☐ | 10 | Bestelljourney | Bestellungen kosten heute 96 Stunden Handarbeit |
| ☐ | 11 | Bestelljourney | Jede Bestellung kommt genau einmal im ERP an |
| ☐ | 12 | Journey 2 Demo | Marco bestellt selbst im Partnerportal |
| ☐ | 13 | Ein Schaden, kein verlorener Faden | 35 Prozent der Servicefälle kommen unvollständig an |
| ☐ | 15 | Journey 3 Demo | Ein Servicefall, von der Mail bis zum Lieferdatum |

Hinweis: Titel 7 «Erleben Sie, wie Ihr nächster Fachpartner zu Ihnen findet» hat 57 Zeichen (Grenze ~55). Aus dem Deck übernommen; kürzen?
Kicker «Live-Demo · Marketing», «Live-Demo · Journey 2», «Live-Demo · Journey 3» sind ebenfalls neu (nach dem Muster von Szene 7).

## 3. Annahmen (im Deck gelb markiert)

**Team-Entscheid:** Gelb = eigene Annahme, nicht aus dem Case. Jeder dieser Werte trägt im Web die Markierung «Annahme»: gepunktete Linie in ink-muted, hochgestelltes **A**, Klick führt zur Herleitung im Anhang. Szenen mit Markierung zeigen im Caption-Bereich die Legende «A = Annahme, Herleitung im Anhang». Kein Gelb.
Schreibweise im Content: `{A:Wert|#backup-N}`. Ein Test prüft, dass es genau 20 Markierungen gibt und alle auf B4–B8 zeigen.

| ☐ | Folie → Szene | Wert | Link | Im Anhang erklärt? |
|---|---|---|---|---|
| ☐ | 9 → 8 | 6. August | B4 | **Nein** – B4 nennt den Termin nicht. Zeile ergänzen? |
| ☐ | 9 → 8 | Kontrollgruppe (10 %) | B4 | **Nein** – Grösse der Kontrollgruppe fehlt im Anhang. |
| ☐ | 14 → 13 | 17 % | B7 | Ja (Rechnung 0,6 × 5 % + 0,4 × 35 %) |
| ☐ | 17 → 16 | 100 (echte Fälle im Pilot) | B7 | **Nein** – steht nur in B2 (R8), nicht in B7. |
| ☐ | 17 → 16 | 80 % (Sicherheitsschwelle) | B7 | Ja |
| ☐ | 17 → 16 | USD 28/Monat | B7 | Ja (USD 0.10 × 280 Aktionen) |
| ☐ | 19 → 18 | 1 AT | B5 | Ja |
| ☐ | 19 → 18 | 6 (neue Partner) | B5 | Ja |
| ☐ | 19 → 18 | 17 % | B7 | Ja |
| ☐ | 19 → 18 | 20 Min. | B7 | Ja |
| ☐ | 19 → 18 | 15 Min. | B7 | Ja (20 − 5 Min. Restaufwand) |
| ☐ | 19 → 18 | +2 Partner pro Monat | B5 | Ja |
| ☐ | 20/21 → 19 | Stufe 2: rund CHF 60’000 + CHF 600/Monat | B8 | Ja |
| ☐ | 20/21 → 19 | Stufe 3: 96 h → 38 h | B6 | Ja |
| ☐ | 20/21 → 19 | Stufe 3: rund CHF 143’000 + CHF 4’950/Monat, davon CHF 3’750 Lizenzen | B8 | Ja |
| ☐ | 22 → 20 | Reserve 10’600 | B4 | Ja |
| ☐ | 22 → 20 | Total 96 PT | B4 | Ja |
| ☐ | 22 → 20 | Tagessatz CHF 1’400 | B4 | Ja |
| ☐ | 22 → 20 | 12 Nutzer × 100 | B4 | Ja |
| ☐ | 22 → 20 | 12 Nutzer × 25 | B4 | Ja |

☐ **Offen:** Drei Annahmen (6. August, Kontrollgruppe 10 %, 100 Pilotfälle) sind im Anhang noch nicht hergeleitet. Bitte Wortlaut liefern, dann ergänze ich B4 bzw. B7.

## 4. Widersprüche und Zahlen (nicht entschieden)

- ☐ **Enterprise-Preis:** Folie 31 (B7) sagt «USD 175 statt 100 je Nutzer», Folie 32 (B8) sagt «USD 175 statt 125». Beides so übernommen. (Vermutung: 100 = Pro Suite ohne, 125 = mit API-Zugang; die 14 × 50 in B8 passen zu 125.) Bitte vereinheitlichen.
- ☐ **Szene 5:** Folie sagt «+30 % mehr gewonnene **Verkaufsabschlüsse**», die Notiz sagt «30 % mehr gewonnene **Verkaufschancen**». Welches stimmt mit der Iflexion-Quelle?
- ☐ **Szene 10, Lösung:** «… in dem **Kunden** ihre Bestellungen selbständig erfassen». Gemeint sind wohl die Partner (B2B, kein Direktverkauf). Unverändert übernommen.
- ☐ **Szene 4, Schublade «So kommen Partner ins CRM»:** Folie nennt Website-Formular, Kampagne, ERP-Import, Endkunden-Anfrage; die Notiz und Szene 6 nennen zusätzlich Messe und Aussendienst. Ergänzen?
- Nachgerechnet, alles stimmig: MVP-Kosten (96 PT × 1’400 = 134’400 + 10’600 = 145’000; laufend 2’900), Stufe 2 (60’280; 600/Monat), Stufe 3 (143’290; 4’950/Monat), Gesamt laufend 8’450, Servicequote 17 % (50 % → 20 %, 80 % → 11 %), CHF 1’230 / 1’060 / 1’400, Bestellungen 57,6 h / 16 % / CHF 3’456, Break-even 65 % und 86 %, CHF 1’450 / 2’900 je Partner, KI USD 28. **Keine Rechenfehler gefunden.**

## 5. «Folie N»-Verweise ersetzt

| ☐ | Wo | Deck | Jetzt |
|---|---|---|---|
| ☐ | Notiz Szene 2 | «MVP (Folie 17)», «Stufe 3 (Folie 18)» | Link Szene 18, Link Szene 19 |
| ☐ | Notiz Szene 3 | «auf der Folie Systeme und Daten» | Link Szene 17 |
| ☐ | Notiz Szene 18 | «von Folie 2», «Stufe 3 (Folie 18)» | Link Szene 2, Link Szene 19 |
| ☐ | Notiz Szene 19 | «Problem von Folie 2», «(Risiko 1)» | Link Szene 2, Link Szene 21 |
| ☐ | Szene 20 | «(Risiko 1)» | Link Szene 21 |
| ☐ | Notiz Szene 21 | «Annahme von Folie 2» | Link Szene 2 |
| ☐ | B1 | Spalte «Folie» (alte Nummern) | Spalte «Szenen» **neu zugeordnet** (R1: 4–7 · R2: 4–7, 18 · R3: 8, 9 · R4: 10–12, B6 · R5: 13–15, B7 · R6: 3–6 · R7: 3, 17 · R8: 13, 16, B7). Bitte prüfen. |
| ☐ | B1 | «Vergleich auf Folie 15» | Link Szene 16 |
| ☐ | B2 | «Folie MVP und Roadmap», «Anhang Kosten von Stufe 2 und 3» | Link Szene 19, Link B8 |
| ☐ | B4 | «Folien 24–26», «Folie 27» | Links B5, B6, B7 und B8 |
| ☐ | B5 | «Folie Kosten und Zusammenarbeit» | Link Szene 20 |
| ☐ | B8 | «(Folie 23)», «(Folie 25)» | Link Szene 20, Link B6 |
| ☐ | Quellen Szenen 3, 4 | «bereitgestellte Originalpräsentation, Folien 3, 16, 18 / 4, 23» | **unverändert** in der Quellenliste: verweist auf ein anderes Dokument, nicht auf dieses Deck. Behalten? |

## 6. Zeiten und Sprecher:innen (Total 30:00)

Laut Team-Chat. Blockbudgets fix, Aufteilung innerhalb der Blöcke ist mein Vorschlag (`estimated: true`), ausser Maik (aus dem Deck). Ein Test prüft Blocksummen und Total.

| ☐ | Block | Szenen und Zeiten | Total |
|---|---|---|---|
| ☐ | Sila | 1 · 0:45 · 2 · 1:15 · 3 · 1:15 · 4 · 1:15 | 4:30 |
| ☑ | Maik (Deck) | 5 · 0:45 · 6 · 0:25 · 7 · 3:20 | 4:30 |
| ☐ | Anya | 8 · 1:00 · 9 (Demo) · 2:00 · 10 · 0:45 · 11 · 0:45 · 12 (Demo) · 1:30 | 6:00 |
| ☐ | Vivienne | 13 · 0:45 · 14 · 1:00 · 15 (Demo) · 2:30 · 16 · 1:45 | 6:00 |
| ☐ | Altina | 17 · 1:15 · 18 · 1:45 · 19 · 1:30 | 4:30 |
| ☐ | Josh | 20 · 1:30 · 21 · 1:15 · 22 · 1:45 | 4:30 |

Sichtbar in der Kapitelübersicht (pro Szene und Blockzeile unten) und im Presenter (Spricht, Sprechblock, Plan-Startzeit).

## 7. Sprecher:innen

☑ Erledigt (siehe 6).

## 8. Notizen: abgeleitet, verschoben, leer

- ☐ **Kernaussage aus dem Titel abgeleitet** (Deck hat keine «Kernaussage:»): Szenen 3, 4, 5, 6, 7, 9, 10, 12, 13, 14, 15, 16 und alle Backup-Szenen. Bitte eigene Kernaussage formulieren, wo der Titel nicht reicht.
- ☐ **Verschoben:** Der Demo-Teil der Notiz von Folie 9 («Demo Kapitel 2: Segment zeigen, auslösen, Mail in Marcos Postfach öffnen. Optional Abmeldung zeigen.») steht jetzt bei Szene 9 (Marketing-Demo).
- ☐ **Doppelte Notizen aufgeteilt:** Folien 11 und 12 hatten dieselbe Notiz. Szene 10 bekommt Hinweis + Rechnung, Szene 11 die Kernaussage «Jede Bestellung kommt genau einmal im ERP an» + Hinweis. Folien 14 und 15 hatten dieselben Annahmen: stehen nur bei Szene 13.
- ☐ **Kein Script im Deck:** Szenen 12, 14, 15, 16 und B1–B8. Im Presenter steht dann «Keine Notizen im Deck».

## 9. Umsetzungsentscheide (bitte bestätigen)

- ☐ **Szene 3, Stufen-Umschalter:** Welche Teile pro Ansicht live sind, ist eine Interpretation: MVP = CRM, ERP lesen, ERP · Stufe 2 = + Website & Marketing · Stufe 3 = + Partnerportal, ERP schreibend · KI-Pilot = MVP + KI-Assistent. «Weiter» geht nur durch MVP-Ansicht → drei Grundsätze; die anderen Stufen per Klick.
- ☐ **«Weiter» schaltet Toggles:** Szene 11, letzter Schritt = «ERP fällt aus»; Szene 16, zweiter Schritt = «Mit KI (Pilot)». So erzählt «Weiter» alles ohne Klick.
- ☐ **Demo-Kapitel der Szenen 9, 12, 15** stehen nicht im Deck (die Folien sind leer). Abgeleitet aus Folie 9 (Notiz) und Folie 25 (B1, Spalte «Demo-Schritt»), je drei Kurzkapitel. Bitte mit dem Prototyp abgleichen.
- ☐ **Szene 8:** Die Tabellenzeile «Datenbasis» (ERP: Status, letzte Bestellung / CRM: Kontakt, Sprache, Opt-in) ist in die Schublade «Daten und Systeme» gewandert, damit es sechs Regelkarten bleiben.
- ☐ **Stufen-Pills, die nicht im Deck stehen:** Szene 20 und Szene 22 zeigen jetzt «MVP» (Szene 22 mit R1 · R2 · R5 · R7). Szene 16: «Pilot nach MVP» → Pill «KI-Pilot nach MVP». Szenen 10/11/12: «Stufe 3 · Zielbild» (Szene 10 mit «…, nicht im MVP»).
- ☐ **Rechner, Bereich «Zusätzliche Partner pro Monat»:** Deck nennt nur 1 und 2. Bereich 1–5 angenommen.
- ☐ **Prototyp:** `PROTOTYPE_URL = '/prototype/index.html'` (eigene Seite, neuer Tab, Datei wird nicht verändert). Der Knopf ist nur aktiv, wenn `public/prototype/index.html` beim Build existiert. **Die Datei liegt bereits im Repo (189 KB) und ist darum jetzt aktiv.** Bitte bestätigen, dass es Viviennes aktuelle Version von `Caleira-PartnerConnect-Demo.html` ist; sonst einfach ersetzen. Die Datei lädt nichts aus dem Internet (geprüft).
- ☑ **Alter Film und Ordner `video/`:** auf `redesign` gelöscht (hing an der alten 3D-Szene). Auf `main` weiterhin vorhanden.
- ☐ **Bild:** Der Ofen von Folien 1 und 24 liegt jetzt unter `public/media/caleira-ofen.png`. Er enthält Verläufe und Grautöne; als Foto erlaubt, sonst Bogen-Motiv aus dem Design-System.

## 10. Phase 1 (Shell und Musterszenen)

- ☐ Bitte Szenen 1, 2, 6 und die Chrome in beiden Themes abnehmen (Screenshots im Chat, Vorschau-URL von Vercel).
- Zusätzlich schon gebaut, weil es nur Daten sind: die vier Demo-Szenen 7, 9, 12, 15 (Baustein DemoCue). Alle anderen Szenen zeigen einen Platzhalter.
- ☐ **Szene 2:** Die Schlüsselzahl «4 AT» ist gross und in Ember (kpi-xl); «96 h» und «35 %» kleiner in Tinte. So gibt es nur eine Ember-Zahl pro Szene. Einverstanden?
- ☐ **Szene 1:** Markenmotiv (Bögen) statt Ofenbild. Das Ofenbild ist für Szene 22 vorgesehen.
- ☐ **Timer** startet automatisch beim ersten «Weiter» auf Szene 1. Zurücksetzen über Notizen oder Presenter-Fenster.
- Schriften: Auf dem Mac ohne Office fehlen Aptos und Calibri; die Screenshots zeigen den System-Fallback. Es gab keinen Überlauf und nichts unter 11 px. Auf dem Schul-PC (Windows mit Office) erscheint Aptos.

## 11. Phase 2 (alle Szenen und Backups)

Alle 22 Hauptszenen und B1–B8 sind gebaut. Jede Szene wurde im Endzustand bei 1920 × 1080 geprüft: kein Überlauf, nichts unter 11 px. Der Nutzenrechner hat 5 Tests; alle Werte aus dem Deck sind abgesichert.

Bitte abnehmen:

- ☐ **Szene 3:** Was später kommt, ist gestrichelt mit grauem Text. Die Stufen-Pills bleiben voll farbig. Ein Klick auf eine Stufe gilt bis zum nächsten «Weiter»; danach zeigt die Szene wieder das MVP.
- ☐ **Szene 11:** Mit «Weiter» schaltet der letzte Schritt auf «ERP fällt aus». Die Übergabe (Schritt 5) wird dann dunkel, und der Ausnahmefall erscheint. Die Kurzlabels für den Ausnahmepfad (Warteschlange …) sind gestrichen, weil die Ausnahme-Box dasselbe sagt.
- ☐ **Szene 16:** Die Empfehlung steht als StatementBox mit dem Kicker «Empfehlung». Der Text ist unverändert, nur ohne das vorangestellte «Empfehlung:».
- ☐ **Szene 17:** Der Schlusssatz «Das ERP bleibt bestehen …» steht als StatementBox. Den Kicker **«Grundsatz»** haben wir ergänzt; er steht nicht im Deck. Ein Klick auf ein Datenobjekt zeigt die Spalte «Andere Systeme».
- ☐ **Szene 18:** Der Rechner steht neben der Nutzenrechnung und startet mit den Werten aus dem Deck (60 %, 5 Min., 2 Partner). Die Formularnutzung geht in 10er-Schritten von 30 bis 90 %; Partner pro Monat von 1 bis 5.
- ☐ **Szene 19:** Unter den Monaten stehen nur Monat und Ziel. Freigabe, Kriterium und Rolle erscheinen beim Klick auf einen Monat in einer Schublade, weil die Folie sonst nicht auf eine Seite passt.
- ☐ **Szene 21:** «Weiter» öffnet ein Risiko nach dem anderen; ein Klick auf eine Karte öffnet sie sofort.
- ☐ **Szene 22:** Das Ofenbild steht rechts, der Text links. Die Zielzeile ist in Amber.
- ☐ **B2 und B3** haben je einen Schritt pro Stufe (B2: MVP, Stufe 2, Stufe 3, KI-Pilot; B3: Nur MVP, + Stufe 2, Zielbild). Der Umschalter macht dasselbe per Klick. Bei mindestens 11 px passt nicht alles auf eine Seite. **Für Phase 3:** Im PDF bekommen B2 und B3 eine Seite pro Stufe, statt nur den Endzustand zu zeigen.
- ☐ **B5–B7** laufen in drei Spalten; eine Karte darf über eine Spalte hinaus weiterlaufen. **B8** hat beide Stufen nebeneinander und Gesamtbild sowie Quellen am Fuss.

## 12. Phase 3 (Presenter, PDF, QA) · ohne Rückfrage entschieden

Diese Punkte habe ich in der Nacht entschieden, weil niemand zum Fragen da war. Bitte prüfen:

- ☐ **PDF:** `npm run export:pdf` rendert die Druckansicht `?print=1` mit 35 Seiten: 22 Hauptszenen im Endzustand, B1, B2 ×4, B3 ×3 und B4–B8.
  - Knöpfe für Schubladen und Sprünge sind im PDF ausgeblendet. Was nur in Schubladen steht, fehlt deshalb im PDF: Daten und Systeme, Methodik & Annahmen, Rollen (Szene 20), Technik im Pilot und die Monatskriterien (Szene 19). Fast alles davon steht auch in B4–B8.
  - Umschalter zeigen den Endzustand: Szene 3 MVP, Szene 11 «ERP fällt aus», Szene 16 «Mit KI».
- ☐ **PDF im Repo:** `public/Caleira_PartnerConnect_Pitch.pdf` (rund 0,9 MB) ist eingecheckt, damit der Download im Modal auch offline und auf Vercel funktioniert. Nach jeder Textänderung bitte `npm run export:pdf` neu laufen lassen.
- ☐ **Browser für die Tests:** `npm run test:e2e` nutzt standardmässig das mitgelieferte Chromium, weil auf diesem Mac kein Chrome installiert ist. Für Chrome oder Edge: `PW_CHANNELS=chrome,msedge npm run test:e2e`.
- ☐ **Schriften:** Auf dem Mac, auf dem gebaut wurde, fehlen Aptos und Calibri. Alle Prüfungen liefen deshalb mit system-ui (San Francisco), das breiter als Calibri ist. Bitte trotzdem einmal auf dem Präsentations-PC durchklicken (`npm run qa` geht auch dort).
- ☐ **README:** Für den Offline-Betrieb steht dort jetzt `npm run preview` statt `npx serve`, weil `npx serve` beim ersten Start Internet braucht.
- ☐ **Vercel:** weiterhin ungelöst. Gepusht ist nur auf den Fork `JoshBon/calanda-partnerconnect`, Branch `redesign`. Für eine Vorschau braucht es entweder einen Draft-PR an `mabehere/calanda-partnerconnect` oder Push-Rechte von Maik.

## 13. Animationen und B9 (Branch `motion-polish`)

- ☐ **Animationen ohne neue Pakete:** Beim Szenenwechsel kommen die Blöcke nacheinander herein; Karten-Gruppen erscheinen einzeln; Verbindungslinien in Schrittfolgen zeichnen sich; Szene 3 lässt beim Stufenwechsel die Pfeile von links nach rechts laufen; Szene 18 zeigt zuerst «heute», dann das Ziel; geänderte Werte im Rechner leuchten kurz auf; Szene 22 hat eine leicht flackernde Glut im Ofen. Alles aus bei «Motion aus», bei prefers-reduced-motion und im PDF. Keine 3D-Animationen (Wunsch des Teams).
- ☐ **B9 «So haben wir gearbeitet» (Anhang C):** neu, nicht im Deck, Titel und Text sind ein Vorschlag. Inhalt: Ablauf in fünf Schritten, was die KI gemacht hat, was das Team verantwortet, was automatisch geprüft wird, Grundsatz mit Verweis auf Szene 16. Bitte prüfen, ob der Ablauf so stimmt (v. a. Schritte 1–3 und wer was gemacht hat). B4 verlinkt jetzt im KI-Absatz auf B9.
- ☐ **PDF:** jetzt 36 Seiten (B9 am Schluss).

## 14. Änderungsrunde 09./10.12.2026 (Vivienne, umgesetzt mit Claude)

| ☐ | Szene | Änderung |
|---|---|---|
| ☐ | alle | Stufen-Pills neu in Erdtönen, weisse Schrift: MVP #5E4434 (Espresso), Stufe 2 #8A5A3B (Cognac), Stufe 3 #AD8C62 (Karamell), KI-Pilot #7D8B6E (Salbei). **Achtung:** `npm run qa` meldet für Stufe 3 (2,8:1) und KI-Pilot (3,3:1) zu wenig Kontrast (Ziel 4,5:1). Bewusst so entschieden; bei Bedarf Schrift dunkel oder Farbe dunkler. |
| ☐ | 1 | Initialen-Kreise vor den Teamnamen entfernt |
| ☐ | 2 | «4 AT» gleich gross und schwarz wie «96 h» und «35 %»; Zielkonflikt etwas tiefer |
| ☐ | 3 | Umschalter «Ansicht» entfernt (immer MVP-Sicht); Kästen tiefer zur Mitte; Pfeile CRM ↔ ERP-Anbindung ↔ ERP beidseitig; Fusszeile auf zwei Zeilen |
| ☐ | 4 | R-Tags entfernt; Illustration von Marco statt «MB» (`public/media/marco-avatar.png`) |
| ☐ | 5 | «Unsere Zielsetzung für Caleira» → «Unser Ziel»; 4 → 1 als dunkle Ziel-Kachel wie Szene 10/13, «1 AT» als Annahme mit Verweis auf B5 |
| ☐ | 8 | Titel «Acht Wochen vor der Heizsaison meldet sich Caleira» |
| ☐ | 10 | «38 h» als Annahme (B6); Schublade: Zeile «Verbleibend: 96 h – 58 h ≈ 38 h pro Monat» |
| ☐ | 13 | Lösung gekürzt: «Pflichtformular auf der Website. Bei Mail per Link zum vorausgefüllten Formular.» |
| ☐ | 16 | Neue Reihenfolge: Mit KI + Daten/Kontrolle/Nutzen/Grenzen → Pilot mit 100 Fällen → Empfehlung (4 statt 5 Schritte) |
| ☐ | 19 | R-Verweise in der Timeline und in den Karten Stufe 2, Stufe 3, KI-Pilot entfernt (Pills oben rechts bleiben) |
| ☐ | 22 | R-Tags neben der MVP-Pill entfernt |
| ☐ | B6 | Herleitung 38 h ergänzt; Gegenrechnung Portal: Kapazitätswert vs. echte Lizenzkosten offengelegt |
| ☐ | Navigation | Nach der letzten Szene führt «Weiter» direkt in den Anhang (B1); «Quellen & Backup» bleibt |
