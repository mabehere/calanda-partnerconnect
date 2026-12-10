# Caleira Pitch

The visual system for the Super Trooper pitch to Caleira AG (Digital Relationship Management, 10.12.2026). Caleira builds premium Cheminées and Öfen, so the deck should feel like a fire seen through an oven window: a warm, calm ground, dark soot, and the heat concentrated in a few places. Built from the current deck (`Caleira_Pitch_Redesign.pptx`, 31 slides).

**All sizes are PowerPoint points.** A 16:9 slide is 960 × 540 pt, so the `px` values in the tokens equal `pt` in PowerPoint one to one (`slide-title` 30px = 30 pt).

## The idea in one line

Cream for reading, soot for moments, fire for meaning. Orange and red are never decoration: each use marks either *the one thing to remember on this slide* or *an Ausbaustufe*.

## Colour

| Role | Token | Hex | Use it for |
| --- | --- | --- | --- |
| Ground | `surface` | #F7F2EB | Every content slide background |
| Card | `surface-card` | #EFE6DA | Cards, KPI tiles, the "Daten und Systeme" boxes |
| Hairline | `line` | #DDD2C4 | Dividers, card outlines if needed |
| Soot | `ink` | #1E1A17 | All text; also the dark slide background |
| Ash | `ink-muted` | #6B6158 | Sources, captions, footer |
| Accent text | `accent-text` | #B3301C (dark slides: #F2A33A) | Kickers and the few words in colour |
| Ember | `ember` | #B3301C | Primary accent: kickers, step circles, MVP, the key number |
| Flame | `flame` | #E5700F | Secondary accent: Stufe 2, large numbers on dark slides |
| Glow | `amber` | #F2A33A | Stufe 3, highlights on dark slides |
| Glut | `glut` | #8C2414 | Rare: pressed/deep version of ember, hover-free emphasis |

Rules that keep it from turning into a fire alarm:

- **One hot colour per slide region.** A slide may use ember *and* the stage colours, but a single card never mixes ember, flame and amber.
- **Small text is only ever `ink`, `ink-muted` or `accent-text`.** Flame and amber fail contrast on cream (2.8:1 and 1.9:1): use them as fills, circles, bars and numbers 36 pt+ on soot, never for body text on cream.
- **Text on flame or amber is soot** (5.5:1, 8.3:1), not white. Text on ember is cream (5.6:1).
- **No blue, green, purple or yellow.** The current deck codes stages and "Ziel" boxes in blue/green/purple and uses bright yellow highlights; all of those go. The yellow `#FFFF00` marks are review notes and must be removed before the pitch.
- This is deliberately not the old burnt orange `#C8501E`: ember is redder, flame is yellower and more saturated, so the deck no longer reads as a generic terracotta.

### Ausbaustufen (stage colours)

The four stages use their own warm earth tones (Espresso, Cognac, Karamell, Salbei), so they never compete with the ember/flame/amber accents used for kickers, key numbers and highlights. Changed 09.12.2026 at the team's request.

| Stage | Token | Pill fill | Pill text |
| --- | --- | --- | --- |
| MVP | `stage-mvp` (Espresso) | #5E4434 | cream |
| Stufe 2 | `stage-2` (Cognac) | #8A5A3B | cream |
| Stufe 3 | `stage-3` (Karamell) | #AD8C62 | cream |
| KI-Pilot | `stage-ki` (Salbei) | #7D8B6E | cream |

Use them only for stage tags (R1, R2 … pills) and the roadmap. Requirement tags (R1–R8) themselves are neutral `surface-card` pills with `ink` text; only the stage label gets colour.

## Type

Two families, both already on every Windows and Mac machine with Office, so nothing to install for six people and the classroom PC.

- **Georgia** (headlines): a warm, slightly old-fashioned serif — craft, not tech. Regular weight only; Georgia Bold is too heavy at headline size.
- **Aptos** (everything else): Office's default sans since 2023. Falls back to Calibri on older Office. Aptos also carries all numbers: Georgia's old-style figures make KPIs like "96 h" bounce.

| Style | Font | Size / leading (pt) | Weight | Where |
| --- | --- | --- | --- | --- |
| `title-hero` | Georgia | 48 / 52 | Regular | Title slide only |
| `section` | Georgia | 40 / 44 | Regular | Chapter dividers (Journey 1, 2, 3, Roadmap) |
| `slide-title` | Georgia | 30 / 36 | Regular | Every content slide, one line, max ~55 characters |
| `kicker` | Aptos | 12 / 16 | Bold, CAPS, +8% spacing | Above the title ("JOURNEY 1 · PARTNERGEWINNUNG"), in `accent-text` |
| `lead` | Aptos | 18 / 26 | Regular | One-sentence subtitle under the title |
| `card-title` | Aptos | 15 / 20 | Bold | Card and box headings |
| `body` | Aptos | 14 / 20 | Regular | Card text, bullets |
| `caption` | Aptos | 11 / 15 | Regular | Sources, footnotes, in `ink-muted` |
| `kpi-xl` | Aptos | 54 / 56 | Bold | The one number a slide is about |
| `kpi` | Aptos | 36 / 40 | Bold | Secondary numbers in a row of tiles |
| `step` | Aptos | 16 / 20 | Bold | Numbers in step circles |

**Floor: nothing under 11 pt** except the 9 pt footer. The current deck has a lot of 8–10 pt text; if it doesn't fit at 11, it belongs in the speaker notes.

Set this once in PowerPoint: *Design → Variants → Fonts → Customize Fonts*: Heading = Georgia, Body = Aptos.

## Layout and spacing

- **Margins:** `space-l` (40 pt) left and right, title baseline at ~70 pt from the top, footer 24 pt from the bottom.
- **Grid:** 12 columns across 880 pt of content width, `space-m` (24 pt) gutters. Two cards = 428 pt each, three = 277 pt, four = 202 pt.
- **Inside cards:** `space-s` (16 pt) padding, `space-xs` (8 pt) between label and text.
- **Radius:** cards `radius-m` (8 pt), small tags `radius-s` (4 pt), stage pills and step circles fully round (`radius-full`). No shadows, no gradients, no outlines on filled cards.

## Components (build them as PowerPoint shapes)

- **Kicker + title:** kicker in `accent-text`, 8 pt gap, `slide-title` in `ink`. Stage pills sit right-aligned on the kicker line.
- **KPI tile:** `surface-card` fill, `kpi` number in `ember`, one `body` line under it, optional `caption` source. Max four in a row. On a soot slide the number is `flame` or `amber` and the tile is `surface-card` dark (#2A2420).
- **Step circle:** 36 pt circle, `ember` fill, `step` number in cream; connector line 1.5 pt in `line`. The active/highlighted step may be soot instead of ember (as on the roadmap slide) — never a third colour.
- **Statement box ("Zielkonflikt", "Empfehlung"):** full-width soot box, `lead` text in cream, kicker in `amber`. Max one per slide.
- **Exception box ("Ausnahmefall"):** `surface-card` with a 3 pt `flame` bar on top — not on the left.
- **Source line:** `caption`, `ink-muted`, bottom of the content area, prefixed "Quelle:".

## Slide types

- **Dark (soot ground):** title slide, chapter dividers, live-demo intro, closing. Use the dark theme values.
- **Light (cream ground):** everything else.

## Content fundamentals

- One message per slide, and the title says it as a sentence ("Schnelle Antworten stärken Ihre Partnergewinnung"), not a topic ("Partnergewinnung").
- About 40 words of visible body text per slide; the rest goes in the notes.
- Numbers carry the argument: put the number first and large, the explanation small.
- Swiss spelling (ss, not ß), Swiss thousands separator (CHF 150'000).

## Applying it to the existing deck

The current deck hard-codes its colours (the beige #E7E1D9 alone appears 825 times), so changing the theme will not recolour it. Cheapest path: set theme colours and fonts in the Slide Master first (Dark 1 #1E1A17, Light 1 #F7F2EB, Dark 2 #6B6158, Light 2 #EFE6DA, Accent 1–4 #B3301C #E5700F #F2A33A #8C2414), then replace the old hex values across the file in one pass rather than slide by slide.
