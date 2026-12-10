# Prompt for Claude Code — Caleira PartnerConnect web pitch (redesign)

> Paste everything below the line into Claude Code. Before you do, put these files into the repo:
> - `docs/source/Caleira_Pitch_Redesign.pptx` (the new deck, 32 slides, with speaker notes)
> - `docs/design-system/` → `tokens.css`, `tokens.json`, `tokens.md`, `README.md`, `preview.html`, `manifest.json` (rename them back to these names; the uploads had hash prefixes)
> Save this file as `docs/PROMPT.md` in the repo. If you know the prototype's URL, replace `<<PROTOTYPE_URL>>`; otherwise leave it.

---

## Context

We are six DBM students at FH Graubünden (agency "Super Trooper") pitching a Salesforce-based relationship management solution, **Caleira PartnerConnect**, to the management of the fictional client **Caleira AG** (Swiss premium Cheminées and Öfen, 4 sites, 150 dealer partners). The pitch is on **10.12.2026**. None of us program, so the result must be robust, easy to present and easy for us to edit.

We already have a working web presentation (React + Vite + GSAP + Framer Motion, on Vercel): https://caleira-partnerconnect.vercel.app — source is **this repository** (the folder you are running in). Its **shell** works well. Its **content and visual design** are outdated.

Your job: **keep the shell, replace the design and the content.**
- New content: `docs/source/Caleira_Pitch_Redesign.pptx` (source of truth for all wording, numbers and speaker notes).
- New design: the "Caleira Pitch" design system in `docs/design-system/` (read `README.md` first, then `tokens.css` / `tokens.json`).
- The clickable prototype is built separately and is **not** part of this app. Demo scenes only hand over to it via a link.

Work on a new branch `redesign` so Vercel builds a preview URL and the current production site stays untouched until we merge.

## What to keep from the existing shell

Audit the old code first and reuse these parts. Restyle them, don't rewrite them:

1. **Scene engine:** one scene at a time, hash URLs (`#scene-N`), keyboard (→ / Space / PageDown = next, ← / PageUp = back, Home / End, F = fullscreen, Esc = close overlays), "Weiter" and back buttons.
2. **In-scene steps:** "Weiter" first advances through a scene's steps (reveals, journey steps), then moves to the next scene. Going back reverses the steps. The step index is part of the URL or state, so a reload doesn't lose the position.
3. **Chrome:**
   - top bar: brand, "PartnerConnect / Management Pitch", motion toggle, notes, fullscreen
   - left chapter rail
   - bottom bar: chapter overview button, scene counter with segmented progress, "Quellen & Backup", back / Weiter
4. **Chapter overview:** a grid of all main scenes with their time budgets; click to jump.
5. **Presenter mode:**
   - notes drawer with timer, per-scene time budget, key message and script
   - "Separates Presenter-Fenster" synced via BroadcastChannel, showing current scene, next scene, step index, notes, elapsed and remaining time
6. **Quellen & Backup modal:** sources, assumptions, AI disclosure, downloads, and links into the backup scenes.
7. **Motion toggle + `prefers-reduced-motion`.**

Remove: all old scenes and their components, the old illustrations (Marco figure, stove) unless they can be recoloured to the new palette in minutes, the Bodoni Moda / Manrope fonts, every old colour value, and the dev file paths that appear in the old speaker notes (e.g. `src/components/Details.tsx`).

## Design rules (from `docs/design-system/README.md`; the README wins if anything here conflicts)

- **Stage:** each scene's content renders on a fixed **960 × 540** logical stage (the design system's sizes are PowerPoint pt = px 1:1). Scale it uniformly to fit the space left by the chrome. The chrome may collapse in fullscreen, e.g. top bar hidden and bottom bar reduced to a thin progress line plus counter. Layout must look identical on 1920×1080, 1366×768 and 1280×800.
- **Themes:** cream (`light`) for every content scene. Soot (`[data-theme="dark"]`) only for the title, the four live-demo scenes and the closing recommendation. The chrome follows the theme of the current scene.
- **Colour roles:** use tokens only, never raw hex in components.
  - Ember: kicker text, step circles, MVP, the one key number.
  - Flame / amber: fills, bars, big numbers on soot only. Never small text on cream.
  - Text on flame or amber is soot; text on ember is cream.
  - No blue, green, purple or yellow anywhere. The deck still contains green, purple and blue boxes and yellow highlights; all of them go.
- **Stage pills:**
  - MVP = ember, Stufe 2 = flame, Stufe 3 = amber, KI-Pilot = ink.
  - Requirement tags (R1–R8) are neutral `surface-card` pills with ink text.
  - Stage pills sit right-aligned on the kicker line.
- **Type:**
  - Georgia (regular only) for headlines.
  - Aptos → Calibri → Segoe UI → system-ui for everything else, all numbers included.
  - Use the 11 styles from `tokens.css` and nothing else.
  - Kicker = 12 px bold caps +0.08em in `accent-text`.
  - **Nothing under 11 px** on the stage.
  - Slide titles are one line, a sentence, ≤ ~55 characters.
- **Layout:** 40 px side margins, 12-column grid over 880 px with 24 px gutters (2 cards = 428, 3 = 277, 4 = 202), 16 px card padding, radius 8 (cards) / 4 (tags) / full (pills, circles). No shadows, no gradients, no outlines on filled cards.
- **Components** (build each once, reuse everywhere):
  - KickerTitle
  - KpiTile
  - StepCircle row with 1.5 px connector
  - StatementBox (full-width soot box, lead text in cream, amber kicker; max one per scene)
  - ExceptionBox (`surface-card` + 3 px flame bar on **top**)
  - StagePill
  - ReqTag
  - SourceLine (caption, ink-muted, prefixed "Quelle:")
  - Drawer ("Daten und Systeme", "Methodik & Annahmen")
  - DemoCue
- **Brand motif:** the oven-window arches from `preview.html` (ember/flame/amber concentric arches in a soot slab) may appear on the title and closing scenes. You may also use the stove picture from slides 1 and 24 of the pptx (extract `image.png`).
- **Language:**
  - German with Swiss spelling: **ss, never ß**.
  - Thousands separator ’ (CHF 145’000).
  - "AT" = Arbeitstage.
  - The interface strings are German too.
- **Motion:** quiet. Fades and short rises of ≤ 300 ms, numbers may count up once. Everything readable with motion off.
- **Fonts and dependencies:** fonts stay system fonts. No external CDN or font requests, because the app must run offline from `dist/` on the classroom PC. Check that layouts don't overflow when Aptos falls back to Calibri or system-ui.

## Content architecture

All scene text, numbers, notes, timings, stage pills and calculator defaults live in **one content file** (e.g. `src/content/scenes.de.ts`), separate from the components, so the team can fix wording without touching layout code. Add a 1-page `EDITING.md` explaining how to change a text, a number or a speaker note.

Speaker notes:
- Come from the pptx notes, cleaned: drop "Notes" / "Sources" labels, move URLs into the sources list.
- Split into **Kernaussage** (key message, one line) and **Script**.
- Speaker name and timing come from patterns like "Maik · 0:45".

Timings:
- Where a scene has no timing, distribute the remaining time of a **30-minute** total evenly.
- Mark those timings as `estimated: true`.
- List them in `REVIEW.md`.

## Scene structure (main flow, 22 scenes, 5 chapters)

The structure follows Marco's year (März → August → Oktober) as the narrative spine, then moves into implementation and the decision. Because the story shows the full target picture but the client only decides on the MVP now, **every scene must show its stage pills clearly**, so management always sees what's in the MVP and what comes later.

| # | Chapter (rail) | Theme | Source slide(s) | Title (≤55 chars) | Build notes |
|---|---|---|---|---|---|
| 1 | – | soot | 1 | Caleira PartnerConnect (`title-hero`) | Subline "Vier Standorte. 150 Partner. Eine verlässliche Beziehung."; kicker "Pitch Digital Relationship Management · 10.12.2026"; team of six with roles; arches motif or stove image. |
| 2 | 01 Ausgangslage | cream | 2 | Gutes Handwerk, verteiltes Wissen | Left: "Caleira AG heute" facts. Right: three KpiTiles revealed one per step (4 AT, 96 h, 35 %); 4 AT is the key number in ember. Last step: StatementBox "Zielkonflikt". |
| 3 | 01 | cream | 3 | Salesforce führt die Beziehung, das ERP bleibt führend | System diagram (Website & CMS → Salesforce CRM → ERP-Anbindung → ERP). **Stage toggle** MVP / Stufe 2 / Stufe 3 / KI-Pilot highlights which parts are live; defaults to MVP. Below it, the three principles as StepCircles with their stage pills. |
| 4 | 01 | cream | 4 | Marcos Weg im vollständigen Zielbild | Marco persona card + the 4 moments (März, August, August, Oktober) with stage pills and R-tags; each moment is clickable and jumps to its journey scene. Drawer: "So kommen Partner ins CRM" + duplicate check rule. Caption: example year after all stages are built, not an MVP schedule. |
| 5 | 02 Partnergewinnung | cream | 5 | Schnelle Antworten stärken Ihre Partnergewinnung | Kicker "Journey 1 · Partnergewinnung". Steps: evidence (≈ 7×, HBR) → industry example (+30 %, vendor report, clearly labelled) → our targets (4 → 1 AT, 20 → 30 %). Source lines exactly as in the pptx. |
| 6 | 02 | cream | 6 | Aus Interesse wird Partnerschaft | 7 StepCircles with actor labels, revealed one per step. Drawer "Daten und Systeme". ExceptionBox: Giulia is absent, Luca takes over; duplicate request rule. |
| 7 | 02 | soot | 7 + 8 | Erleben Sie, wie Ihr nächster Fachpartner zu Ihnen findet | DemoCue: the 3 demo chapters (Fachpartner / Ihr Vertrieb / Partnerschaft), the line "Klickbarer Prototyp · simulierte Daten", button "Prototyp öffnen" → `<<PROTOTYPE_URL>>` in a new tab (keep the URL in one config constant; if it is still `<<PROTOTYPE_URL>>`, show the button disabled and list it in `REVIEW.md`). The presenter window shows the demo script from the notes. |
| 8 | 03 Heizsaison & Bestellung | cream | 9 | Acht Wochen vor der Heizsaison melden wir uns | Replaces the topic title "Markting Strategie". Turn the table into 5–6 rule cards: Segment, Auslöser (mini timeline 6. August → Saisonstart), E-Mail, Versandlogik, Abmeldung, Messung (control group, "Öffnungsrate ist kein Erfolg"). Pills: Stufe 2, R3. |
| 9 | 03 | soot | 10 | So erreicht die Heizsaison-Mail Marco | DemoCue for the marketing demo (segment, trigger, mail in Marco's inbox, optional opt-out). |
| 10 | 03 | cream | 11 | Bestellungen kosten heute 96 Stunden Handarbeit | Problem / Lösung / Ziel as three cards (no green). Key number 96 h → 38 h. Clear label "Stufe 3 · Zielbild, nicht im MVP". Drawer "Methodik & Annahmen" with the 480 × 60 % × 12 min calculation → link to B6. |
| 11 | 03 | cream | 12 | Jede Bestellung kommt genau einmal im ERP an | 6 StepCircles with actor labels and the KPI measuring point. **Toggle "ERP fällt aus"** shows the exception path (queue, "In Übertragung", automatic retry, no duplicate order). Drawer "Daten und Systeme". |
| 12 | 03 | soot | 13 | Marco bestellt selbst im Partnerportal | DemoCue for demo chapter 3. |
| 13 | 04 Service & KI | cream | 14 | 35 Prozent der Servicefälle kommen unvollständig an | Problem / Lösung / Ziel (35 % → 17 %). Drawer "Methodik & Annahmen" with the 60 % / 5 % / 35 % assumptions → link to B7. Pills MVP, R5 + KI-Pilot, R8. |
| 14 | 04 | cream | 15 | Ein Schaden, kein verlorener Faden | 7 StepCircles with actor labels (mark step 2 "KI (Pilot)" with the KI-Pilot pill). Drawer "Daten und Systeme". ExceptionBox: no heat in the heating season → escalation to David Meier on the same day. |
| 15 | 04 | soot | 16 | Ein Servicefall, von der Mail bis zum Lieferdatum | DemoCue for demo chapter 4. |
| 16 | 04 | cream | 17 | KI nur, wenn der Pilot überzeugt | Marco's example mail as a quote. **Toggle Ohne KI (MVP) / Mit KI (Pilot)**. Three pilot targets as KpiTiles (≥ 90 %, 0, −20 %). Daten / Kontrolle / Nutzen / Grenzen as 4 small cards. Drawer "Technik im Pilot". The recommendation as the closing line. |
| 17 | 05 Umsetzung & Entscheid | cream | 18 | Ein klarer Kern, saubere Verbindungen | Data ownership table as an interactive list: click a data object → shows the leading system and who reads or writes. Four cards: Schnittstellen, Fehlerverhalten, Zugriffsrechte, Datenqualität. Footer statement "Das ERP bleibt bestehen und wird nicht ersetzt." |
| 18 | 05 | cream | 19 | Vier Tage werden einer, 35 Prozent werden 17 | Three KPI rows (before → after, measuring method, owner). **Calculator** (see below). Caption: freed time is capacity, not cost savings. |
| 19 | 05 | cream | 20 + 21 | Sechs Monate, sechs Freigaben | Slide 21 duplicates 20; merge them. Steps: months 1–6 as a gate timeline (click a month → its approval criterion and role from the notes M1–M6) → "Pilotziel verfehlt" rule → "Danach" stage cards Stufe 2 / Stufe 3 / KI-Pilot in stage colours. |
| 20 | 05 | cream | 22 | Im Budget: CHF 145’000 einmalig, CHF 2’900 pro Monat | One-off table and monthly table, two KpiTiles "CHF 5’000" / "CHF 100" Luft. Roles in a drawer. Link to B8 (costs for Stufe 2 and 3). |
| 21 | 05 | cream | 23 | Früh erkennen, klar zuständig | Four risk cards; each reveals Frühwarnzeichen / Massnahme / Verantwortlich per step or on click. Caption with the thresholds note. |
| 22 | 05 | soot | 24 | Eine verlässliche Beziehung | Recommendation summary, "Was wir heute von Ihnen brauchen" (3 StepCircles), and the closing line "Nächsten Oktober springt bei Marco wieder eine Scheibe. Diesmal weiss Caleira Bescheid." Arches motif or stove image. |

**Backup scenes** (not counted in 1–22, not in the main progress bar; reachable from "Quellen & Backup", from the drawers and by URL `#backup-N`), each rebuilt from its slide in the cream theme:

| # | Source slide | Title |
|---|---|---|
| B1 | 25 | Nachweise R1–R8 |
| B2 | 26 | Was kommt wann: R1–R8 nach Stufen |
| B3 | 27 | Was funktioniert wann? Die Journeys je Ausbaustufe (journey × stage matrix; a stage toggle is welcome) |
| B4 | 28 | Annahmen, Quellen und KI-Nutzung |
| B5 | 29 | Annahmen zur Partnergewinnung (Journey 1) |
| B6 | 30 | Annahmen zur Bestellung (Journey 2) |
| B7 | 31 | Annahmen zum Servicefall (Journey 3) |
| B8 | 32 | Annahmen zu den Kosten von Stufe 2 und 3 |

Every "Folie N" reference in the deck (slides 2, 19, 25, 26, 28, 32 and their notes) is out of date. Replace each with a link to the right scene or backup scene.

## Calculator (scene 18) — must reproduce the deck exactly at default values

Inputs, with a Reset button:
- Formularnutzung `f` (default 60 %, range 30–90 %)
- Restaufwand je Fall `r` (default 5 min; presets 0 / 5 / 10)
- Zusätzliche Partner pro Monat `p` (default 2)

Formulas (all from the deck appendix):
- Unvollständige Servicefälle = `f × 5 % + (1 − f) × 35 %` → 60 % gives **17 %** (50 % → 20 %, 80 % → 11 %).
- Fälle unvollständig = `round(200 × that rate)` → **34** (instead of 70).
- Service-Kapazität CHF/Monat = `((70 − n) × 20 + n × (20 − r)) min ÷ 60 × CHF 60`. At default: 36 × 20 + 34 × 15 = 1’230 min ≈ 20.5 h ≈ **CHF 1’230** (r = 10 → CHF 1’060, r = 0 → CHF 1’400).
- Break-even per new partner = `CHF 34’800 ÷ (p × 12)` → p = 2 gives **CHF 1’450** per partner per year (p = 1 → CHF 2’900).

Write unit tests that assert all of these values. The label stays: "Kapazitätswert, keine Kostensenkung."

## Content corrections (apply them, and list each one in `REVIEW.md`)

- Typos and wording:
  - "Markting Strategie" → new title above.
  - "ladet" → "lädt".
  - "logged sich ein" → "meldet sich an".
  - "Wertschöpfende" → "wertschöpfende".
  - Missing spaces from line breaks ("meldetSchaden", "Mailmit").
- New sentence titles: scenes 8, 9, 10, 11, 12, 13, 15 are **proposals**. Flag them for team approval.
- Slide 31 says Enterprise costs "USD 175 statt 100" per user, while slide 32 says "USD 175 statt 125". Keep the deck text and flag the mismatch; don't decide.
- **Yellow highlights in the pptx are open review items, not design.** Render them as normal text and list every one in `REVIEW.md` for the team to confirm:
  - slide 9: 6. August, Kontrollgruppe (10 %)
  - slide 14: 17 %
  - slide 17: 100, 80 %, USD 28/Monat
  - slide 19: 1 AT, 6, 17 %, 20 Min., 15 Min., +2 Partner pro Monat
  - slides 20/21: Stufe 2 costs, 96 h → 38 h, Stufe 3 costs
  - slide 22: 10’600, 96, CHF 1’400, 12 Nutzer × 100, 12 Nutzer × 25
- Never change a number on your own. If a calculation in the deck looks wrong, flag it in `REVIEW.md`.

## Interaction rules

- Every scene tells its story with **zero clicks**. Toggles and drawers default to the state the presenter needs (MVP view, ERP online, without KI first), and "Weiter" alone walks through everything.
- Clicks inside a scene never trigger scene navigation, and keyboard focus inside an input doesn't swallow → / Space for longer than the input needs (Esc leaves the input).
- Drawers and modals: Esc closes them, focus is trapped while open and returns afterwards.
- Overlays (notes, overview, backup) never change the current scene or step.

## Exports and robustness

- `npm run export:pdf` (Playwright): renders every main scene in its **final step state**, then the backup scenes, at 1920×1080, into `public/Caleira_PartnerConnect_Pitch.pdf`. Link it in the "Quellen & Backup" modal. This is our fallback if the browser fails on the day.
- `npm run build` output must work offline (`npx serve dist` from a USB stick): no CDN, no remote fonts, no runtime fetches.
- Keep the AI disclosure in the backup modal, updated to the slide 28 wording.

## How to work — phases with stops

Work lean: smallest diff that does the job, no new dependencies unless the shell lacks something essential, no refactoring of shell code beyond restyling and the content split.

**Phase 0 — Audit and content extraction. STOP after this.**
1. Create branch `redesign`.
2. Write `docs/SHELL-AUDIT.md` (≤ 1 page): which files form the engine, chrome, presenter, overview and backup modal; what you'll keep, restyle and delete.
3. Extract the pptx (text, tables, notes, highlights) with python-pptx into `src/content/scenes.de.ts` following the scene table above.
4. Create `REVIEW.md` with all corrections, flags, proposed titles and estimated timings.
5. Show me the scene list with titles and timings, plus `REVIEW.md`, and wait.

**Phase 1 — Re-skinned shell + 3 sample scenes. STOP after this.**
- Tokens wired in (import `docs/design-system/tokens.css`, use `var(--…)` everywhere), chrome restyled for both themes, the shared components built.
- Scenes 1 (soot title), 2 (KPI reveal + StatementBox) and 6 (step flow + drawer + ExceptionBox) finished.
- Push, give me the Vercel preview URL and screenshots at 1920×1080, and wait for group approval.

**Phase 2 — All remaining scenes and backup scenes.** Build them in order. Commit after each chapter.

**Phase 3 — Presenter features, exports, QA. Then report.** Run and report on:
- Contrast of every text/background pair against the design system ratios (≥ 4.5:1 for text < 18 px).
- No text under 11 px on the stage, no overflow with Calibri or system-ui fallback.
- No colour outside the tokens (grep for hex values in `src/`).
- Keyboard-only run through all 22 scenes and their steps, forwards and backwards.
- Presenter window stays in sync across scene and step changes; timer total = 30:00.
- Calculator tests pass.
- PDF export generated and checked page by page.
- Offline build works.

Finish with a short report: what's done, what's in `REVIEW.md` for the team, and anything you couldn't do.
