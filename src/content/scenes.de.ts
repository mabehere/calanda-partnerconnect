/*
 * Caleira PartnerConnect · Inhalte aller Szenen (Deutsch, Schweizer Schreibweise)
 *
 * Quelle der Wahrheit: docs/source/Caleira_Pitch_Redesign.pptx (32 Folien).
 * Hier stehen ALLE Texte, Zahlen, Sprechernotizen, Zeiten, Stufen-Pills und Rechner-Werte.
 * Layout-Code liest nur aus dieser Datei. Anleitung: EDITING.md.
 *
 * Regeln beim Bearbeiten:
 *   - ss statt ß, Tausendertrennzeichen ’ (CHF 145’000), «» als Anführungszeichen.
 *   - Links auf andere Szenen im Text: [Linktext](#scene-18) oder [Linktext](#backup-6).
 *   - Zahlen nur ändern, wenn das Team sie freigegeben hat (siehe REVIEW.md).
 */

// ─── Einstellungen ──────────────────────────────────────────────────────────

/** Link auf den klickbaren Prototyp (eigene Seite in public/prototype/, öffnet in neuem Tab). Platzhalter <<…>> = Knopf deaktiviert. */
export const PROTOTYPE_URL = '/prototype/index.html';

/** Gesamtdauer des Pitches in Sekunden (30 Minuten). */
export const TOTAL_SECONDS = 30 * 60;

/** Sprechblöcke laut Team-Chat. Die Zeiten der Szenen im Block müssen sich zum Blockbudget addieren (Test prüft das). */
export const SPEAKER_BLOCKS: { speaker: string; from: number; to: number; seconds: number }[] = [
  { speaker: 'Sila', from: 1, to: 4, seconds: 270 },
  { speaker: 'Maik', from: 5, to: 7, seconds: 270 },
  { speaker: 'Anya', from: 8, to: 12, seconds: 360 },
  { speaker: 'Vivienne', from: 13, to: 16, seconds: 360 },
  { speaker: 'Altina', from: 17, to: 19, seconds: 270 },
  { speaker: 'Josh', from: 20, to: 22, seconds: 270 },
];

/**
 * Annahmen (im Deck gelb markiert): eigene Werte, nicht aus dem Case.
 * Im Text so markieren: {A:Wert|#backup-N}  →  Wert mit gepunkteter Linie und hochgestelltem «A», Link zur Herleitung.
 */
export const ASSUMPTION_LEGEND = 'A = Annahme, Herleitung im Anhang';

export const PITCH = {
  brand: 'Caleira',
  product: 'PartnerConnect',
  chromeTitle: 'PartnerConnect / Management Pitch',
  date: '10.12.2026',
  agency: 'Super Trooper',
} as const;

// ─── Typen ──────────────────────────────────────────────────────────────────

export type Stage = 'MVP' | 'Stufe 2' | 'Stufe 3' | 'KI-Pilot';
export type Req = 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7' | 'R8';
export type Theme = 'light' | 'dark';
export type ChapterId = 'c1' | 'c2' | 'c3' | 'c4' | 'c5';

/** Eine Stufen-Pill mit den zugehörigen Anforderungen, z. B. MVP · R1 R2 R7. */
export interface StagePillGroup {
  stage: Stage;
  reqs: Req[];
  /** Abweichender Pill-Text, z. B. «Stufe 3 · Zielbild». Leer = Stufenname. */
  label?: string;
}

export interface Notes {
  /** Kernaussage: eine Zeile. */
  kernaussage: string;
  /** true = nicht aus dem Deck, sondern aus dem Titel abgeleitet (siehe REVIEW.md). */
  kernaussageDerived?: boolean;
  /** Sprechtext / Regieanweisungen. Leer = keine Notizen im Deck. */
  script: string;
}

export interface Timing {
  seconds: number;
  /** true = im Deck keine Zeitangabe, gleichmässig verteilt (siehe REVIEW.md). */
  estimated: boolean;
}

export interface SceneBase<B = unknown> {
  /** URL-Anker: scene-1 … scene-22, backup-1 … backup-9 */
  id: string;
  /** Kurzlabel für Übersicht und Presenter, z. B. «05» oder «B3». */
  label: string;
  chapter: ChapterId | null;
  theme: Theme;
  /** Herkunft im Deck (Foliennummern). */
  sourceSlides: number[];
  kicker: string;
  title: string;
  /** deck = Titel aus dem Deck · proposal = neuer Satztitel, Freigabe durch das Team offen */
  titleStatus: 'deck' | 'proposal';
  pills: StagePillGroup[];
  timing: Timing;
  /** Sprecher:in. null = im Deck nicht angegeben. */
  speaker: string | null;
  /** Was jeder «Weiter»-Klick innerhalb der Szene zeigt. Länge = Anzahl Schritte (mind. 1). */
  steps: string[];
  notes: Notes;
  /** Quellenzeile(n) auf der Bühne, ohne «Quelle:» (wird automatisch vorangestellt). */
  sourceLines: string[];
  body: B;
}

export interface Kpi { value: string; label: string; detail?: string; key?: boolean }
export interface Step { text: string; actor: string; pill?: Stage; kpi?: boolean; mail?: boolean }
export interface Card { title: string; lines: string[] }
export interface FormField { label: string; off: string | null; on: string | null; offHint?: string; conf?: string }
export interface Drawer { title: string; items: string[]; link?: { label: string; href: string } }
export interface ExceptionBox { title?: string; lines: string[] }
export interface Statement { kicker: string; text: string }
export interface DemoCue {
  chapterNo: number;
  meta: string;
  lead: string;
  chapters: { no: string; title: string; text: string }[];
  disclaimer: string;
}
export interface Table { head: string[]; rows: string[][]; total?: string[] }

function scene<B>(s: SceneBase<B>): SceneBase<B> {
  return s;
}

// ─── Kapitel (linke Leiste) ─────────────────────────────────────────────────

export const CHAPTERS: { id: ChapterId; no: string; title: string }[] = [
  { id: 'c1', no: '01', title: 'Ausgangslage' },
  { id: 'c2', no: '02', title: 'Partnergewinnung' },
  { id: 'c3', no: '03', title: 'Heizsaison & Bestellung' },
  { id: 'c4', no: '04', title: 'Service & KI' },
  { id: 'c5', no: '05', title: 'Umsetzung & Entscheid' },
];

// ─── Hauptszenen ────────────────────────────────────────────────────────────

export const s01 = scene({
  id: 'scene-1', label: '01', chapter: null, theme: 'dark', sourceSlides: [1],
  kicker: 'Pitch Digital Relationship Management · 10.12.2026',
  title: 'Caleira PartnerConnect', titleStatus: 'deck',
  pills: [],
  timing: { seconds: 45, estimated: true }, speaker: 'Sila',
  steps: ['Titel und Team'],
  notes: {
    kernaussage: 'Das Feuer begeistert, die Beziehung entscheidet.',
    script: 'Kurz: wer wir sind, wer was präsentiert. Danach direkt in die Ausgangslage.',
  },
  sourceLines: [],
  body: {
    subline: 'Vier Standorte. 150 Partner. Eine verlässliche Beziehung.',
    agency: 'Agentur Super Trooper',
    team: [
      { name: 'Altina', role: 'Solution Architect' },
      { name: 'Anya', role: 'Marketing & Commerce Consultant' },
      { name: 'Josh', role: 'Project Manager' },
      { name: 'Maik', role: 'CRM Sales Consultant' },
      { name: 'Sila', role: 'Account Lead' },
      { name: 'Vivienne', role: 'Service & AI Consultant' },
    ],
    image: { src: '/media/caleira-ofen.png', alt: 'Caleira-Ofen mit Feuer hinter der Scheibe' },
  },
});

export const s02 = scene({
  id: 'scene-2', label: '02', chapter: 'c1', theme: 'light', sourceSlides: [2],
  kicker: 'Ausgangslage',
  title: 'Gutes Handwerk, verteiltes Wissen', titleStatus: 'deck',
  pills: [],
  timing: { seconds: 75, estimated: true }, speaker: 'Sila',
  steps: ['Caleira AG heute', '4 AT', '96 h', '35 %', 'Zielkonflikt'],
  notes: {
    kernaussage: '16 von 20 qualifizierten Anfragen werden nie Partner.',
    script: 'Drei Zahlen aus dem Case, die später unsere drei Journeys werden. Zwei davon löst das MVP ([Szene 18](#scene-18)), die 96 h löst Stufe 3 mit dem Partnerportal ([Szene 19](#scene-19)). Zielkonflikt und offene Annahme ehrlich benennen (V1).',
  },
  sourceLines: [],
  body: {
    factsTitle: 'Caleira AG heute',
    facts: [
      'Sitz in Chur, 70 Mitarbeitende',
      'Standorte Chur, Locarno, Hamburg, Paris',
      '150 aktive Fachpartner als Hauptkanal (B2B)',
      'ERP führend, daneben Excel und E-Mails',
      'Website nur einsprachig',
    ],
    kpis: [
      { value: '4 AT', label: 'bis zur ersten persönlichen Antwort', detail: '80 Anfragen, 20 qualifiziert, nach 90 Tagen nur 4 neue Partner' },
      { value: '96 h', label: 'pro Monat manuelle ERP-Erfassung', detail: '480 von 1’200 Bestellungen, je 12 Minuten' },
      { value: '35 %', label: 'der Servicefälle unvollständig', detail: 'Klärung dauert im Median 6 Arbeitstage' },
    ] as Kpi[],
    statement: {
      kicker: 'Zielkonflikt',
      text: 'Mehr Partner gewinnen und gleichzeitig im Alltag verlässlicher werden, mit max. CHF 150’000.',
    } as Statement,
  },
});

export const s03 = scene({
  id: 'scene-3', label: '03', chapter: 'c1', theme: 'light', sourceSlides: [3],
  kicker: 'Unsere Lösung',
  title: 'Salesforce führt die Beziehung, das ERP bleibt führend', titleStatus: 'deck',
  pills: [],
  timing: { seconds: 75, estimated: true }, speaker: 'Sila',
  steps: ['Systembild im MVP', 'Drei Grundsätze'],
  notes: {
    kernaussage: 'Salesforce führt die Beziehung, das ERP bleibt führend.', kernaussageDerived: true,
    script: [
      'Salesforce führt die Beziehung zu den Partnern. Das bestehende ERP bleibt führend für Produkte, Preise, Partnerstamm und Aufträge. Es gibt keinen Direktverkauf an Endkunden.',
      'MVP bedeutet erste Ausbaustufe. Darin enthalten sind Partnerbetreuung, Lead-Prozess und Servicefälle sowie eine lesende Verbindung zum ERP. Neue Partner und Ersatzteilaufträge werden im MVP manuell im ERP angelegt. Salesforce Pro Suite bildet den CRM-Kern.',
      'Website und Marketing folgen in Stufe 2. Das Bestellportal mit schreibender ERP-Anbindung folgt in Stufe 3. KI setzen wir erst nach erfolgreichem Pilot ein.',
      'Technische Details wie Transaktions-ID, automatische Wiederholungen und Fehlerliste folgen später in [Szene 17 · Systeme und Daten](#scene-17).',
      'Wie die Zusammenarbeit im vollständigen Zielbild aussieht, zeigen wir jetzt an Marco.',
    ].join('\n\n'),
  },
  sourceLines: [],
  body: {
    /** Systemkette von links nach rechts. */
    nodes: [
      { id: 'web', title: 'Website & CMS', lines: [{ stage: 'Stufe 2', text: 'DE, IT, FR' }, { text: 'Für Partner und Endkunden' }] },
      { id: 'crm', title: 'Salesforce CRM', lines: [{ stage: 'MVP', text: 'Leads und Partner' }, { stage: 'MVP', text: 'Servicefälle' }] },
      { id: 'int', title: 'ERP-Anbindung', lines: [{ stage: 'MVP', text: 'ERP-Daten lesen' }, { stage: 'Stufe 3', text: 'Bestellungen ans ERP übertragen' }] },
      { id: 'erp', title: 'ERP (bestehend)', lines: [{ text: 'Führend für Produkte, Preise, Partnerstamm und Aufträge' }] },
    ] as { id: string; title: string; lines: { stage?: Stage; text: string }[] }[],
    laterTitle: 'Spätere Ausbaustufen',
    modules: [
      { id: 'marketing', title: 'Website & Marketing', stage: 'Stufe 2' },
      { id: 'portal', title: 'Partnerportal', stage: 'Stufe 3' },
      { id: 'ki', title: 'KI-Assistent', stage: 'KI-Pilot' },
    ] as { id: string; title: string; stage: Stage }[],
    /** Stufen-Umschalter: welche Teile in welcher Ansicht live sind. Standard = MVP. */
    stageViews: {
      'MVP': ['crm', 'int:MVP', 'erp'],
      'Stufe 2': ['web', 'crm', 'int:MVP', 'erp', 'marketing'],
      'Stufe 3': ['web', 'crm', 'int:MVP', 'int:Stufe 3', 'erp', 'marketing', 'portal'],
      'KI-Pilot': ['crm', 'int:MVP', 'erp', 'ki'],
    } as Record<Stage, string[]>,
    defaultView: 'MVP' as Stage,
    principles: [
      { text: 'Kein Lead ohne nächsten Schritt und verantwortliche Person', stage: 'MVP', label: 'Im MVP' },
      { text: 'Kein Servicefall ohne Zuständigkeit und Rückmeldung', stage: 'MVP', label: 'Im MVP' },
      { text: 'Jede Bestellung kommt genau einmal im ERP an', stage: 'Stufe 3', label: 'Ab Stufe 3' },
    ] as { text: string; stage: Stage; label: string }[],
    caption: 'MVP (erste Ausbaustufe): Sales Cloud und Service Cloud mit lesender ERP-Anbindung.\nSpäter: Website und Marketing (Stufe 2), Bestellportal (Stufe 3), KI nach erfolgreichem Pilot.',
    noteSources: ['Systemrollen und Ausbaustufen: bereitgestellte Originalpräsentation, Folien 3, 16 und 18.'],
  },
});

export const s04 = scene({
  id: 'scene-4', label: '04', chapter: 'c1', theme: 'light', sourceSlides: [4],
  kicker: 'Customer Journey',
  title: 'Marcos Weg im vollständigen Zielbild', titleStatus: 'deck',
  pills: [],
  timing: { seconds: 75, estimated: true }, speaker: 'Sila',
  steps: ['Marco Bianchi', 'März · Partner werden', 'August · Heizsaison-Mail', 'August · Bestellung im Portal', 'Oktober · Servicefall mit KI'],
  notes: {
    kernaussage: 'Marcos Weg im vollständigen Zielbild.', kernaussageDerived: true,
    script: [
      'Marco Bianchi ist Ofenbauer in Locarno und spricht Italienisch. Er möchte schnelle Antworten, klare Preise und eine Ansprechperson, die seine Situation kennt.',
      'Die Monate zeigen einen beispielhaften Jahresablauf nach Umsetzung der Ausbaustufen. Sie sind kein Zeitplan für die Einführung des MVP.',
      'Wir begleiten Marco von seiner Partneranfrage über eine Heizsaison-Mail und eine Bestellung bis zum Servicefall. Die Kennzeichnung zeigt, welche Ausbaustufe jeweils nötig ist.',
      'Die Partnerbetreuung übernimmt Giulia mit Luca als Stellvertretung. Im Service ist Sofia zuständig, dringende Fälle gehen an David.',
      'Anfragen kommen über Website, Messe, Aussendienst oder Kampagne ins CRM. Die 150 Bestandspartner kommen aus dem ERP. Bei unklaren Dubletten entscheidet ein Mensch.',
      'Wie diese Zusammenarbeit konkret aussieht, zeigen wir jetzt an Marco. Wir beginnen mit seiner ersten Anfrage als möglicher Fachpartner.',
    ].join('\n\n'),
  },
  sourceLines: [],
  body: {
    persona: {
      initials: 'MB',
      /** Illustration statt Initialen (rund freigestellt). */
      image: { src: '/media/marco-avatar.png', alt: 'Illustration von Marco Bianchi, Ofenbauer' },
      name: 'Marco Bianchi',
      role: 'Ofenbauer, Locarno',
      facts: [
        'Inhaber Bianchi Ofenbau SA, spricht Italienisch',
        'Will schnelle Antworten, klare Preise und einen Ansprechpartner, der Bescheid weiss',
      ],
    },
    moments: [
      { no: 1, month: 'März', title: 'Partner werden', pills: [{ stage: 'MVP', reqs: [] }, { stage: 'Stufe 2', reqs: [] }], href: '#scene-5' },
      { no: 2, month: 'August', title: 'Heizsaison-Mail', pills: [{ stage: 'Stufe 2', reqs: [] }], href: '#scene-8' },
      { no: 3, month: 'August', title: 'Bestellung im Portal', pills: [{ stage: 'Stufe 3', reqs: [] }], href: '#scene-10' },
      { no: 4, month: 'Oktober', title: 'Servicefall mit KI', pills: [{ stage: 'MVP', reqs: [] }, { stage: 'KI-Pilot', reqs: [] }], href: '#scene-13' },
    ] as { no: number; month: string; title: string; pills: StagePillGroup[]; href: string }[],
    team: 'Partnerbetreuung: Giulia Rossi, Stellvertretung Luca Ferrari · Service: Sofia Keller, Eskalation an David Meier',
    drawer: {
      title: 'So kommen Partner ins CRM',
      items: [
        'Website-Formular',
        'Kampagne',
        'ERP-Import 150 Bestandspartner',
        'Endkunden-Anfrage (nur Weiterleitung)',
        'Bei jedem Eingang: Dublettenprüfung über E-Mail, Firma und PLZ gegen CRM und ERP-Partnerstamm. Unklare Treffer entscheidet ein Mensch.',
      ],
    } as Drawer,
    caption: 'Beispielhafter Jahresablauf nach Umsetzung der Ausbaustufen, kein Zeitplan für das MVP.',
    noteSources: ['Demo-Figuren, Kanäle und Journey: bereitgestellte Originalpräsentation, Folien 4 und 23. Ausbaustufen: Folie 18.'],
  },
});

export const s05 = scene({
  id: 'scene-5', label: '05', chapter: 'c2', theme: 'light', sourceSlides: [5],
  kicker: 'Journey 1 · Partnergewinnung',
  title: 'Schnelle Antworten stärken Ihre Partnergewinnung', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R1', 'R2', 'R7'] }, { stage: 'Stufe 2', reqs: ['R6'] }],
  timing: { seconds: 45, estimated: false }, speaker: 'Maik',
  steps: ['Wissenschaftliche Evidenz', 'Praxisbeispiel aus der Branche', 'Unser Ziel'],
  notes: {
    kernaussage: 'Schnelle Antworten stärken Ihre Partnergewinnung.', kernaussageDerived: true,
    script: 'Für Sie zählt nicht nur die Qualität Ihrer Öfen, sondern auch, wie schnell und verlässlich Sie auf neue Fachpartner reagieren. Die HBR-Studie zeigt die Relevanz zeitnaher Kontaktversuche für die Lead-Qualifizierung; damit ist ein substanzielles Gespräch gemeint, nicht ein gewonnener Partner. Ein externer Anbieterbericht aus der Heizungs- und Klimabranche nennt 30 % mehr gewonnene Verkaufschancen nach CRM- und Angebotsoptimierung inklusive CPQ. Keine isolierte Kausalwirkung und keine eigene Referenz. Für Caleira setzen wir das Ziel, die persönliche Antwortzeit von vier auf einen Arbeitstag im Median zu senken und die Partner-Conversion innert 90 Tagen von 20 auf 30 % zu erhöhen (vier auf sechs von 20 qualifizierten Anfragen). Das sind im Pilot zu validierende Ziele.',
  },
  sourceLines: [],
  body: {
    evidence: {
      label: 'Wissenschaftliche Evidenz', value: '≈ 7×',
      text: 'Höhere Chance auf Lead-Qualifizierung bei Kontaktversuch innert einer Stunde gegenüber einem Versuch eine Stunde später.',
      /** Quellenzeilen exakt wie im Deck (zwei Zeilen). */
      source: ['1,25 Mio. Leads · 42 US-Unternehmen', 'Oldroyd et al., Harvard Business Review (2011), S. 28.'],
    },
    example: {
      label: 'Praxisbeispiel aus der Branche', value: '+30 %',
      text: 'Mehr gewonnene Verkaufsabschlüsse nach CRM- und Angebotsoptimierung bei einem US-Hersteller von Heizungs- und Klimaanlagen.',
      source: ['Iflexion, Salesforce Manufacturing CRM, o. D.', 'Externer Anbieterbericht; keine eigene Kundenreferenz.'],
    },
    targetsLabel: 'Unser Ziel',
    targets: [
      /** key = dunkle Ziel-Kachel mit Balken, wie das Ziel in Szene 10 und 13. */
      { value: '4 AT → {A:1 AT|#backup-5}', label: 'Persönliche Antwortzeit (Median) verkürzen.', key: true },
      { value: '20 % → 30 %', label: 'Partner-Conversion innert 90 Tagen (4 → 6 von 20)' },
    ] as Kpi[],
    caption: 'Basis: Case. Eigene Zielwerte, im Pilot zu validieren; externe Referenzen sind keine Ergebnisgarantie.',
    noteSources: [
      'https://hbr.org/2011/03/the-short-life-of-online-sales-leads',
      'https://www.iflexion.com/portfolio/salesforce-manufacturing-crm',
    ],
  },
});

export const s06 = scene({
  id: 'scene-6', label: '06', chapter: 'c2', theme: 'light', sourceSlides: [6],
  kicker: 'Journey 1 · Partnergewinnung',
  title: 'Aus Interesse wird Partnerschaft', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R1', 'R2', 'R7'] }, { stage: 'Stufe 2', reqs: ['R6'] }],
  timing: { seconds: 25, estimated: false }, speaker: 'Maik',
  steps: ['Schritt 1', 'Schritt 2', 'Schritt 3', 'Schritt 4', 'Schritt 5', 'Schritt 6', 'Schritt 7', 'Ausnahmefall'],
  notes: {
    kernaussage: 'Aus Interesse wird Partnerschaft.', kernaussageDerived: true,
    script: 'Website, Messe, Aussendienst oder Kampagne: Alle Anfragen werden zentral erfasst. R6 (mehrsprachige Website) erst Stufe 2. CRM (R1/R2) und lesende ERP-Anbindung (R7) im MVP. Fünf Kriterien: Fachbetrieb mit Montage, Fachausweis, Ausstellung, Gebietsschutz, Produktinteresse. Mensch bestätigt. Giulia ist abwesend, Luca übernimmt automatisch bei unveränderter Frist. Nach Erstgespräch gibt die Vertriebsleitung frei, ERP-Verantwortliche legen Partner manuell an, CRM übernimmt die Nummer lesend. Kein Portalzugang im MVP. Vertriebsleitung misst Antwortzeit ab Eingang bis dokumentiertem persönlichem Kontakt, keine automatische Mail; aktive Fachpartner je Monatskohorte innerhalb von 90 Tagen. Gleiche Definitionen vor/nach Rollout, Vorjahresmonat und saisonale Besetzung berücksichtigen; unbeantwortete Anfragen separat erfassen. 90-Tage-Kohorte erst nach voller Frist auswerten. Funktionale Soll-Anforderungen per Testfall validieren.',
  },
  sourceLines: [],
  body: {
    flow: [
      { text: 'Partnerangebot entdecken (Website IT, Stufe 2)', actor: 'Marco', pill: 'Stufe 2' },
      { text: 'Anfrage senden; Bestätigung erhalten; Lead entsteht im CRM', actor: 'Marco · System' },
      { text: 'Dubletten prüfen; fünf Kriterien, Mensch bestätigt', actor: 'Vertrieb' },
      { text: 'Nach PLZ/Standort zuweisen; Aufgabe und Frist setzen', actor: 'System' },
      { text: 'Persönlicher Kontakt und Erstgespräch vereinbaren', actor: 'Partnerbetreuung' },
      { text: 'Vertriebsfreigabe; Partner manuell im ERP anlegen', actor: 'Vertriebsleitung · ERP' },
      { text: 'Willkommensmail; Kontakt, nächste Schritte, CRM-Historie', actor: 'Marco · Vertrieb' },
    ] as Step[],
    drawer: {
      title: 'Daten und Systeme',
      items: [
        'Website/CMS: Anfrage, Sprache, Quelle (IT ab Stufe 2).',
        'Weitere Eingänge: Messe, Aussendienst, Kampagne.',
        'Salesforce: Lead, Kontakte, Aufgaben, Historie und Verkaufschance.',
        'ERP: Partnerstamm und Partnernummer führend; CRM liest.',
        'KPI: Eingang bis persönliche Antwort (ohne Auto-Mail); aktive ERP-Partnernummer innert 90 Tagen.',
      ],
    } as Drawer,
    exception: {
      title: 'Ausnahmefall',
      lines: [
        'Giulia Rossi ist abwesend. Luca Ferrari übernimmt den Lead und die offene Aufgabe automatisch. Die ursprüngliche Frist bleibt bestehen.',
        'Doppelte Anfrage: Abgleich mit CRM/ERP; unklare Treffer prüft ein Mensch.',
      ],
    } as ExceptionBox,
  },
});

export const s07 = scene({
  id: 'scene-7', label: '07', chapter: 'c2', theme: 'dark', sourceSlides: [7, 8],
  kicker: 'Live-Demo · Journey 1',
  title: 'Erleben Sie, wie Ihr nächster Fachpartner zu Ihnen findet', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R1', 'R2', 'R7'] }, { stage: 'Stufe 2', reqs: ['R6'] }],
  timing: { seconds: 200, estimated: false }, speaker: 'Maik',
  steps: ['Demo Kapitel 1'],
  notes: {
    kernaussage: 'Erleben Sie, wie Ihr nächster Fachpartner zu Ihnen findet.', kernaussageDerived: true,
    script: '3:20 inkl. Übergabe. HTML öffnen, Pitch-Modus Kapitel 1. Alle Zeitangaben und Daten im Prototyp sind simuliert. R6 erst Stufe 2, CRM MVP, ERP manuell, kein Portal bis Stufe 3. Abschliessend an Anya / Kapitel 2 übergeben.',
  },
  sourceLines: [],
  body: {
    chapterNo: 1,
    meta: 'Caleira PartnerConnect / R1 · R2 · R7',
    lead: 'Vom ersten Interesse zur persönlichen Geschäftsbeziehung.',
    chapters: [
      { no: '01', title: 'Fachpartner', text: 'Entdecken und anfragen' },
      { no: '02', title: 'Ihr Vertrieb', text: 'Qualifizieren und betreuen' },
      { no: '03', title: 'Partnerschaft', text: 'Willkommen und Übersicht' },
    ],
    disclaimer: 'Klickbarer Prototyp · simulierte Daten · Website Stufe 2 / CRM-Kern MVP',
  } as DemoCue,
});

export const s08 = scene({
  id: 'scene-8', label: '08', chapter: 'c3', theme: 'light', sourceSlides: [9],
  kicker: 'Zwischen Journey 1 und 2 · Marketing',
  title: 'Acht Wochen vor der Heizsaison meldet sich Caleira', titleStatus: 'proposal',
  pills: [{ stage: 'Stufe 2', reqs: ['R3'] }],
  timing: { seconds: 60, estimated: true }, speaker: 'Anya',
  steps: ['Sechs Regeln der Heizsaison-Mail'],
  notes: {
    kernaussage: 'Acht Wochen vor der Heizsaison melden wir uns, nicht mittendrin.',
    script: 'Die Mail ist der Grund, warum Marco im August bestellt. Sie verbindet Journey 1 und 2. Endkunden-Inhalte zur Heizsaison laufen separat über Website und Händlersuche (R6).',
  },
  sourceLines: [],
  body: {
    rules: [
      { title: 'Segment', lines: ['Aktive Fachpartner', 'Bestätigtes Opt-in', 'Seit 90 Tagen ohne Bestellung'] },
      { title: 'Auslöser', lines: ['8 Wochen vor Saisonstart, also am {A:6. August|#backup-4}'] },
      { title: 'E-Mail', lines: ['In der Sprache des Partners', 'Von der persönlichen Ansprechperson', 'Link direkt in den Katalog'] },
      { title: 'Versandlogik', lines: ['Max. 1 Mail pro 14 Tage', 'Stopp bei Bestellung, Abmeldung oder eskaliertem Servicefall', 'Nach 10 Tagen ohne Reaktion: Anruf statt zweite Mail'] },
      { title: 'Abmeldung', lines: ['Link in jeder Mail, wirkt sofort auf die Berechtigung im CRM'] },
      { title: 'Messung', lines: ['Bestellungen der Angeschriebenen in 30 Tagen vs. {A:Kontrollgruppe (10 %)|#backup-4}', 'Öffnungsrate ist kein Erfolg'] },
    ] as Card[],
    /** Mini-Zeitleiste in der Karte «Auslöser». */
    timeline: { from: '6. August', span: '8 Wochen', to: 'Saisonstart' },
    drawer: {
      title: 'Daten und Systeme',
      items: ['ERP: Status, letzte Bestellung', 'CRM: Kontakt, Sprache, Opt-in'],
    } as Drawer,
  },
});

export const s09 = scene({
  id: 'scene-9', label: '09', chapter: 'c3', theme: 'dark', sourceSlides: [10],
  kicker: 'Live-Demo · Marketing',
  title: 'So erreicht die Heizsaison-Mail Marco', titleStatus: 'proposal',
  pills: [{ stage: 'Stufe 2', reqs: ['R3'] }],
  timing: { seconds: 120, estimated: true }, speaker: 'Anya',
  steps: ['Demo Kapitel 2'],
  notes: {
    kernaussage: 'So erreicht die Heizsaison-Mail Marco.', kernaussageDerived: true,
    script: 'Demo Kapitel 2: Segment zeigen, auslösen, Mail in Marcos Postfach öffnen. Optional Abmeldung zeigen.',
  },
  sourceLines: [],
  body: {
    chapterNo: 2,
    meta: 'Caleira PartnerConnect / R3',
    lead: 'Vom Segment bis zur Mail in Marcos Postfach.',
    chapters: [
      { no: '01', title: 'Segment', text: 'Aktive Partner mit Opt-in' },
      { no: '02', title: 'Auslöser', text: 'Mail am 6. August' },
      { no: '03', title: 'Marcos Postfach', text: 'Mail öffnen, optional Abmeldung' },
    ],
    disclaimer: 'Klickbarer Prototyp · simulierte Daten · Marketing-Journey Stufe 2',
  } as DemoCue,
});

export const s10 = scene({
  id: 'scene-10', label: '10', chapter: 'c3', theme: 'light', sourceSlides: [11],
  kicker: 'Journey 2 · Bestellung',
  title: 'Bestellungen kosten heute 96 Stunden Handarbeit', titleStatus: 'proposal',
  pills: [{ stage: 'Stufe 3', reqs: ['R4'], label: 'Stufe 3 · Zielbild, nicht im MVP' }],
  timing: { seconds: 45, estimated: true }, speaker: 'Anya',
  steps: ['Problem', 'Lösung', 'Ziel'],
  notes: {
    kernaussage: 'Bestellungen kosten heute 96 Stunden Handarbeit.', kernaussageDerived: true,
    script: 'Wichtig: Das Portal ist nicht im MVP (Lizenzen und schreibende Schnittstelle). Wir zeigen hier das Zielbild.\n\nRechnung: 480 manuelle Bestellungen × 60 % übers Portal = 288 × 12 Min. = 57,6 h ≈ 58 h pro Monat (Annahme: Portalbestellungen ohne Handarbeit). Kapazitätswert, keine Kosteneinsparung.',
  },
  sourceLines: [],
  body: {
    problem: { title: 'Problem', lines: ['Caleira-Mitarbeitende investieren 96 h pro Monat in manuelle ERP-Erfassungen. Diese Zeit können sie nicht in wertschöpfende Aktivitäten investieren.'] } as Card,
    solution: { title: 'Lösung', lines: ['Salesforce-getriebenes Partnerportal, in dem Kunden ihre Bestellungen selbständig erfassen und nachverfolgen können.'] } as Card,
    goal: { title: 'Ziel', value: '96 h → {A:38 h|#backup-6}', label: 'Zeitaufwand für Bestellungen minimieren.' },
    caption: 'Basis: Case. Ziel: eigene Annahme, Herleitung im Anhang.',
    drawer: {
      title: 'Methodik & Annahmen',
      items: [
        '480 manuelle Bestellungen × 60 % übers Portal = 288 × 12 Min. = 57,6 h ≈ 58 h pro Monat',
        'Verbleibend: 96 h – 58 h ≈ 38 h pro Monat',
        'Annahme: Portalbestellungen ohne Handarbeit',
        'Kapazitätswert, keine Kosteneinsparung',
      ],
      link: { label: 'Annahmen zur Bestellung (B6)', href: '#backup-6' },
    } as Drawer,
  },
});

export const s11 = scene({
  id: 'scene-11', label: '11', chapter: 'c3', theme: 'light', sourceSlides: [12],
  kicker: 'Journey 2 · Bestellung',
  title: 'Jede Bestellung kommt genau einmal im ERP an', titleStatus: 'proposal',
  pills: [{ stage: 'Stufe 3', reqs: ['R4'], label: 'Stufe 3 · Zielbild' }],
  timing: { seconds: 45, estimated: true }, speaker: 'Anya',
  steps: ['Schritt 1', 'Schritt 2', 'Schritt 3', 'Schritt 4', 'Schritt 5', 'Schritt 6', 'ERP fällt aus'],
  notes: {
    kernaussage: 'Jede Bestellung kommt genau einmal im ERP an.',
    script: 'Wichtig: Das Portal ist nicht im MVP (Lizenzen und schreibende Schnittstelle). Wir zeigen hier das Zielbild.',
  },
  sourceLines: [],
  body: {
    flow: [
      { text: 'Marco klickt den Link in der E-Mail und meldet sich an', actor: 'Marco', mail: true },
      { text: 'Partnerportal lädt Katalog mit Partnerpreis (Daten aus dem ERP)', actor: 'System' },
      { text: 'Marco füllt Warenkorb und trägt Referenz ein', actor: 'Marco' },
      { text: 'Marco bestellt', actor: 'Marco' },
      { text: 'Partnerportal übergibt die Bestellung mit Transaktions-ID ans ERP', actor: 'System', kpi: true },
      { text: 'Partnerportal zeigt Bestätigung und Status bis zur Lieferung an', actor: 'System' },
    ] as Step[],
    kpiLabel: 'KPI-Messpunkt',
    toggle: { off: 'ERP online', on: 'ERP fällt aus' },
    exception: {
      title: 'Ausnahmefall',
      lines: [
        'Das ERP ist nicht erreichbar: Die Bestellung bleibt in der Warteschlange, Marco sieht «In Übertragung».',
        'Automatischer Retry. Schickt Marco nochmals, entsteht kein Doppelauftrag.',
      ],
    } as ExceptionBox,
    drawer: {
      title: 'Daten und Systeme',
      items: [
        'Partnerportal: Katalog, Warenkorb, Bestellung und Status',
        'ERP: führt Produkte, Preise, Lager und Aufträge, vergibt Auftragsnummer und Status',
        'Integration: Übergabe mit Transaktions-ID, bei Ausfall Warteschlange ohne Doppelauftrag',
        'Salesforce CRM: Bestellungen am Partner-Account lesen, Journey bei Bestellung stoppen',
        'E-Mail: Link aus der Kampagne in den Katalog, Auftragsbestätigung an den Partner',
      ],
    } as Drawer,
  },
});

export const s12 = scene({
  id: 'scene-12', label: '12', chapter: 'c3', theme: 'dark', sourceSlides: [13],
  kicker: 'Live-Demo · Journey 2',
  title: 'Marco bestellt selbst im Partnerportal', titleStatus: 'proposal',
  pills: [{ stage: 'Stufe 3', reqs: ['R4'], label: 'Stufe 3 · Zielbild' }],
  timing: { seconds: 90, estimated: true }, speaker: 'Anya',
  steps: ['Demo Kapitel 3'],
  notes: {
    kernaussage: 'Marco bestellt selbst im Partnerportal.', kernaussageDerived: true,
    script: '',
  },
  sourceLines: [],
  body: {
    chapterNo: 3,
    meta: 'Caleira PartnerConnect / R4',
    lead: 'Vom Katalog bis zum Status, auch wenn das ERP ausfällt.',
    chapters: [
      { no: '01', title: 'Katalog', text: 'Katalog und Warenkorb' },
      { no: '02', title: 'ERP-Ausfall', text: 'Warteschlange und Retry' },
      { no: '03', title: 'Status', text: 'Bestätigung bis zur Lieferung' },
    ],
    disclaimer: 'Klickbarer Prototyp · simulierte Daten · Partnerportal Stufe 3',
  } as DemoCue,
});

export const s13 = scene({
  id: 'scene-13', label: '13', chapter: 'c4', theme: 'light', sourceSlides: [14],
  kicker: 'Journey 3 · Servicefall',
  title: '35 Prozent der Servicefälle kommen unvollständig an', titleStatus: 'proposal',
  pills: [{ stage: 'MVP', reqs: ['R5'] }, { stage: 'KI-Pilot', reqs: ['R8'] }],
  timing: { seconds: 45, estimated: true }, speaker: 'Vivienne',
  steps: ['Problem', 'Lösung', 'Ziel'],
  notes: {
    kernaussage: '35 Prozent der Servicefälle kommen unvollständig an.', kernaussageDerived: true,
    script: 'Annahmen: 60 % der Fälle kommen übers Formular. Über das Formular sind noch 5 % unvollständig. Per Mail oder Telefon bleibt es bei 35 %.',
  },
  sourceLines: [],
  body: {
    problem: { title: 'Problem', lines: ['35 % der Fälle kommen unvollständig an. Bis alles geklärt ist: Median 6 Arbeitstage.'] } as Card,
    solution: { title: 'Lösung', lines: ['Pflichtformular auf der Website. Bei Mail per Link zum vorausgefüllten Formular.'] } as Card,
    goal: { title: 'Ziel', value: '35 % → {A:17 %|#backup-7}', label: 'unvollständige Fälle bei Eingang (KPI) + schnellere Bearbeitung (Klärung im Median < 6 Arbeitstage)' },
    caption: 'Basis: Case. Ziel: eigene Annahme, Herleitung im Anhang.',
    drawer: {
      title: 'Methodik & Annahmen',
      items: [
        '60 % der Fälle kommen übers Formular.',
        'Über das Formular sind noch 5 % unvollständig.',
        'Per Mail oder Telefon bleibt es bei 35 %.',
        '0,6 × 5 % + 0,4 × 35 % = 17 %',
      ],
      link: { label: 'Annahmen zum Servicefall (B7)', href: '#backup-7' },
    } as Drawer,
  },
});

export const s14 = scene({
  id: 'scene-14', label: '14', chapter: 'c4', theme: 'light', sourceSlides: [15],
  kicker: 'Journey 3 · Servicefall',
  title: 'Ein Schaden, kein verlorener Faden', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R5'] }, { stage: 'KI-Pilot', reqs: ['R8'] }],
  timing: { seconds: 60, estimated: true }, speaker: 'Vivienne',
  steps: ['Schritt 1', 'Schritt 2', 'Schritt 3', 'Schritt 4', 'Schritt 5', 'Schritt 6', 'Schritt 7', 'Ausnahmefall'],
  notes: {
    kernaussage: 'Ein Schaden, kein verlorener Faden.', kernaussageDerived: true,
    script: '',
  },
  sourceLines: [],
  body: {
    flow: [
      { text: 'Familie Rusconi meldet Schaden, Marco schreibt Mail', actor: 'Marco' },
      { text: 'Fall eröffnet, automatische Mail mit vorausgefülltem Formular', actor: 'System · KI (Pilot)', pill: 'KI-Pilot', kpi: true, mail: true },
      { text: 'Marco prüft und ergänzt das Formular', actor: 'Marco' },
      { text: 'Fall vollständig, Status-Mail an Marco', actor: 'System', mail: true },
      { text: 'Nach Regel an Service Chur zugewiesen', actor: 'System' },
      { text: 'Garantie geprüft, Ersatzteilauftrag im ERP erfasst', actor: 'Sofia Keller · Service Chur' },
      { text: 'Lieferdatum an Marco, Fall abgeschlossen', actor: 'Sofia Keller · Service Chur', mail: true },
    ] as Step[],
    kpiLabel: 'KPI-Messpunkt',
    drawer: {
      title: 'Daten und Systeme',
      items: [
        'Salesforce Service Cloud: Fall, Status, Zuständigkeit, Status-Mails',
        'Formular auf Website und per Link, ohne Login (MVP)',
        'ERP: Bestellung und Ofen (Asset) lesen. Den Ersatzteilauftrag erfasst der Service im ERP.',
        'KI trägt Bestellung aus der Mail vor, Partner bestätigt (Pilot)',
        'Fälle und Status im Partnerportal (Stufe 3)',
      ],
    } as Drawer,
    exception: {
      title: 'Ausnahmefall',
      lines: [
        'Endkunde ohne Wärme mitten in der Heizsaison: Eskalation an David Meier (Serviceleitung), Antwort noch am selben Tag.',
        'Marco wird über die Priorität informiert.',
      ],
    } as ExceptionBox,
  },
});

export const s15 = scene({
  id: 'scene-15', label: '15', chapter: 'c4', theme: 'dark', sourceSlides: [16],
  kicker: 'Live-Demo · Journey 3',
  title: 'Ein Servicefall, von der Mail bis zum Lieferdatum', titleStatus: 'proposal',
  pills: [{ stage: 'MVP', reqs: ['R5'] }, { stage: 'KI-Pilot', reqs: ['R8'] }],
  timing: { seconds: 150, estimated: true }, speaker: 'Vivienne',
  steps: ['Demo Kapitel 4'],
  notes: {
    kernaussage: 'Ein Servicefall, von der Mail bis zum Lieferdatum.', kernaussageDerived: true,
    script: '',
  },
  sourceLines: [],
  body: {
    chapterNo: 4,
    meta: 'Caleira PartnerConnect / R5 · R8',
    lead: 'Vom Fall über Rückfrage und Eskalation bis zum Abschluss.',
    chapters: [
      { no: '01', title: 'Fall', text: 'Fall und Rückfrage' },
      { no: '02', title: 'Zuständigkeit', text: 'Zuweisung und Eskalation' },
      { no: '03', title: 'Abschluss', text: 'Lieferdatum an Marco' },
    ],
    disclaimer: 'Klickbarer Prototyp · simulierte Daten · Service MVP / KI im Pilot',
  } as DemoCue,
});

export const s16 = scene({
  id: 'scene-16', label: '16', chapter: 'c4', theme: 'light', sourceSlides: [17],
  kicker: 'KI-Entscheid',
  title: 'KI nur, wenn der Pilot überzeugt', titleStatus: 'deck',
  pills: [{ stage: 'KI-Pilot', reqs: ['R8'], label: 'KI-Pilot nach MVP' }],
  timing: { seconds: 105, estimated: true }, speaker: 'Vivienne',
  steps: ['Beispiel · ohne KI', 'Mit KI (Pilot) · Daten, Kontrolle, Nutzen, Grenzen', 'Drei Pilotziele', 'Empfehlung'],
  notes: {
    kernaussage: 'KI nur, wenn der Pilot überzeugt.', kernaussageDerived: true,
    script: '',
  },
  sourceLines: [],
  body: {
    example: 'Beispiel: Marco mailt «Alpin 80 bei Rusconi: Scheibe gesprungen, sie können nicht mehr heizen.»',
    toggle: { off: 'Ohne KI (MVP)', on: 'Mit KI (Pilot)' },
    withoutKi: { title: 'Ohne KI (MVP): Marco füllt selbst aus', lines: [] } as Card,
    withKi: { title: 'Mit KI (Pilot): KI füllt vor, Marco bestätigt', lines: [] } as Card,
    /** Servicefall-Formular: was ohne KI (MVP) und mit KI (Pilot) schon ausgefüllt ist. off/on = null heisst leer. */
    form: [
      { label: 'Partner', off: 'Bianchi Ofenbau SA', on: 'Bianchi Ofenbau SA' },
      { label: 'Bestellung', off: null, offHint: 'aus Liste wählen ▾', on: 'CH-1031', conf: '86 %' },
      { label: 'Produkt', off: null, on: 'Alpin 80', conf: '97 %' },
      { label: 'Problem', off: null, on: 'Glasbruch', conf: '95 %' },
      { label: 'Endkunde', off: null, on: 'Rusconi', conf: '90 %' },
      { label: 'Dringlichkeit', off: null, offHint: 'merkt erst der Service', on: 'hoch', conf: '88 %' },
    ] as FormField[],
    pilotLabel: 'Pilot mit {A:100|#backup-7} echten Fällen',
    pilotTargets: [
      { value: '≥ 90 %', label: 'Bestellung richtig' },
      { value: '0', label: 'dringende Fälle übersehen' },
      { value: '−20 %', label: 'Zeit, bis Fall vollständig' },
    ] as Kpi[],
    cards: [
      { title: 'Daten', lines: ['Liest Mail- oder Formulartext. Lernt Dringlichkeit aus abgeschlossenen Fällen.'] },
      { title: 'Kontrolle', lines: ['Marco bestätigt jeden Vorschlag. Unter {A:80 %|#backup-7} Sicherheit bleibt das Feld leer.'] },
      { title: 'Nutzen', lines: ['Dringende Fälle früher erkannt. Weniger Aufwand für Marco (Klärungszeit sinkt).'] },
      { title: 'Grenzen', lines: ['Kann falsch zuordnen. Datenschutz prüfen. Entscheidet nie über Garantie.'] },
    ] as Card[],
    drawer: {
      title: 'Technik im Pilot',
      items: [
        'Basis: Service Cloud und Agentforce for Service (Salesforce)',
        'Daten in Caleiras Salesforce, Hyperforce in der Schweiz',
        'Dringlichkeit: eigenes Modell (Case Classification), nur aus Caleiras abgeschlossenen Fällen, mind. 400 aus den letzten 6 Monaten',
        'Bestellung, Produkt, Problem, Endkunde: Sprachmodell (Prompt Builder) liest Marcos Mail, feste Vorlage, ohne Training',
        'Sprachmodell speichert nichts und lernt nicht mit Caleiras Daten',
        'Offen: Rechnet das Sprachmodell in der Schweiz oder der EU? Klären mit der Offerte vor dem Pilot',
        'Nutzung ca. {A:USD 28/Monat|#backup-7}, dazu höhere Edition (Offerte vor dem Pilot)',
      ],
      link: { label: 'Annahmen zum Servicefall (B7)', href: '#backup-7' },
    } as Drawer,
    recommendation: { kicker: 'Empfehlung', text: 'Im MVP ohne KI starten. Die KI kommt nur, wenn der Pilot alle drei Ziele erreicht.' } as Statement,
  },
});

export const s17 = scene({
  id: 'scene-17', label: '17', chapter: 'c5', theme: 'light', sourceSlides: [18],
  kicker: 'Systeme und Daten',
  title: 'Ein klarer Kern, saubere Verbindungen', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R7'] }],
  timing: { seconds: 75, estimated: true }, speaker: 'Altina',
  steps: ['Wer führt welche Daten', 'Vier Grundsätze', 'Das ERP bleibt'],
  notes: {
    kernaussage: 'Das ERP führt die Stammdaten, Salesforce führt die Beziehung.',
    script: 'In der Demo zeigt das Datenfluss-Band unten jede Übergabe.',
  },
  sourceLines: [],
  body: {
    tableHead: ['Daten', 'Führend', 'Andere Systeme'],
    /** Interaktive Liste: Klick auf ein Datenobjekt zeigt das führende System und wer liest oder schreibt. */
    ownership: [
      { data: 'Produkte, Preise, Lager', leading: 'ERP', others: 'Portal liest' },
      { data: 'Partnerstamm, Partnernummer', leading: 'ERP', others: 'CRM liest, beantragt Neuanlage' },
      { data: 'Aufträge, Status', leading: 'ERP', others: 'Portal erfasst (Stufe 3), CRM liest' },
      { data: 'Eingebaute Öfen (Seriennummer)', leading: 'ERP', others: 'CRM liest, Servicefall verknüpft' },
      { data: 'Leads, Kontakte, Aktivitäten', leading: 'Salesforce', others: '–' },
      { data: 'Servicefälle', leading: 'Salesforce', others: 'Portal zeigt Status' },
      { data: 'Berechtigung, Abmeldung', leading: 'Salesforce', others: 'Marketing liest' },
      { data: 'Website-Inhalte', leading: 'CMS', others: '–' },
    ],
    cards: [
      { title: 'Schnittstellen', lines: ['MVP: ERP → Salesforce lesend (Partnerstamm, Aufträge, Assets). Neuer Partner: Antrag an ERP. Schreibend ins ERP erst mit dem Portal.'] },
      { title: 'Fehlerverhalten', lines: ['Jede Übertragung mit Transaktions-ID. Retry 3× alle 5 Minuten, danach Fehlerliste mit Zuständigkeit IT. Doppelte IDs werden ignoriert.'] },
      { title: 'Zugriffsrechte', lines: ['Partnerbetreuung und Service nach Rolle, Marketing nur Kontakt und Berechtigung. Ab Stufe 3 sehen Partner im Portal nur eigene Daten.'] },
      { title: 'Datenqualität', lines: ['Dubletten: Neue Anfragen über E-Mail, Firma und PLZ, bestehende Partner über die ERP-Nummer. Bereinigung vor der Migration, unklare Fälle entscheidet ein Mensch.'] },
    ] as Card[],
    footer: 'Das ERP bleibt bestehen und wird nicht ersetzt.',
  },
});

export const s18 = scene({
  id: 'scene-18', label: '18', chapter: 'c5', theme: 'light', sourceSlides: [19],
  kicker: 'Business Value',
  title: 'Vier Tage werden einer, 35 Prozent werden 17', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: [] }],
  timing: { seconds: 105, estimated: true }, speaker: 'Altina',
  steps: ['Drei Kennzahlen', 'Nutzenrechnung'],
  notes: {
    kernaussage: 'Die Szene zeigt nur den Nutzen des MVP.',
    script: 'Es löst Problem 1 (Antwortzeit, neue Partner) und Problem 3 (unvollständige Servicefälle) aus [Szene 2](#scene-2). Die 96 Stunden kommen erst mit dem Portal in Stufe 3 ([Szene 19](#scene-19)). Frei werdende Zeit ist Kapazität, noch keine Einsparung. Ehrlich: Die Effizienz allein zahlt das MVP nicht. Das Argument ist Wachstum (mehr Partner) – dafür fehlt noch der Umsatz je Partner. Zielwerte sind Annahmen und werden im Monat 1 festgelegt.',
  },
  sourceLines: [],
  body: {
    kpiRows: [
      { label: 'Erste persönliche Antwort', before: '4 AT', after: '{A:1 AT|#backup-5}', method: 'Lead-Eingang bis erste persönliche Antwort', owner: 'Vertriebsleitung · ab Pilot', key: true },
      { label: 'Neue Partner nach 90 Tagen', before: '4', after: '{A:6|#backup-5}', method: 'Lead-Datum bis ERP-Partnernummer, je Monatskohorte', owner: 'Vertriebsleitung · ab Pilot, Auswertung nach 90 Tagen' },
      { label: 'Unvollständige Servicefälle', before: '35 %', after: '{A:17 %|#backup-7}', method: 'Status «Angaben fehlen» bei Eingang', owner: 'Serviceleitung · ab Pilot' },
    ],
    calcTitle: 'Nutzenrechnung · Kapazität in CHF pro Monat',
    calcLines: [
      'Service (MVP): 36 × {A:20 Min.|#backup-7} + 34 × {A:15 Min.|#backup-7} ≈ 20,5 h ≈ CHF 1’230 (CHF 1’060–1’400 je nach Restaufwand)',
      'Wachstum: {A:+2 Partner pro Monat|#backup-5}. Umsatz je Partner klären wir mit Caleira im Monat 1',
    ],
    caption: 'Frei werdende Zeit ist Kapazität, keine Kostensenkung. Sie fliesst in schnellere Antworten und die Heizsaison-Spitze.',
    link: { label: 'Annahmen zum Servicefall (B7)', href: '#backup-7' },
  },
});

export const s19 = scene({
  id: 'scene-19', label: '19', chapter: 'c5', theme: 'light', sourceSlides: [20, 21],
  kicker: 'MVP und Roadmap',
  title: 'Sechs Monate, sechs Freigaben', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: ['R1', 'R2', 'R5', 'R7'], label: 'MVP · Jan.–Juni 2027' }],
  timing: { seconds: 90, estimated: true }, speaker: 'Altina',
  steps: ['Sechs Monate, sechs Freigaben', 'Pilotziel verfehlt', 'Danach'],
  notes: {
    kernaussage: 'Jeder Monat endet mit einer Freigabe durch den Kunden.',
    script: [
      'Monat 1 = Januar 2027. Pilotziel verfehlt: Bei einem kritischen Fehler geht der betroffene Prozess nicht live, Nachtest im Monat 6. Ist nur die Antwortzeit zu lang, starten wir trotzdem und klären im Lenkungsausschuss: Werkzeug oder Besetzung? Darum ist die Antwortzeit im Pilot ein Messwert und kein Freigabekriterium. Reihenfolge begründen: Das Portal bringt die 96 Stunden, kommt aber nach dem MVP, weil es eine schreibende Schnittstelle und Lizenzen über dem laufenden Budget braucht.',
      'Kritischer Fehler = falsche oder fehlende ERP-Daten, falsche Zugriffsrechte oder eine verlorene Anfrage bzw. ein verlorener Fall.',
      'Lenkungsausschuss: Sponsor, Process Owner Vertrieb und Service, Projektleitung Super Trooper, monatlich.',
      'Warum sind 6 Partner und 17 % keine Pilotkriterien? Der Pilot ist dafür zu kurz und zu klein: Die Partnerquote braucht 90 Tage, und 10 Partner bringen nur rund 13 Servicefälle pro Monat. Beide KPIs messen wir ab Rollout.',
      'Danach: Stufe 2 erst, wenn Sprache und Opt-in gepflegt sind (R1 vor R3). Stufe 3 löst das dritte Problem aus [Szene 2](#scene-2): 96 h → rund 38 h manuelle ERP-Erfassung pro Monat (bei 60 % Portalnutzung). Nur mit eigenem Business Case, die Lizenzen rechnen sich erst ab rund 65 % Portalnutzung. Zeitpunkt (Vorschlag): Entscheid Ende 2027 nach der ersten Heizsaison mit PartnerConnect, live vor der Heizsaison 2028. KI-Pilot: Salesforce Case Classification braucht mind. 400 abgeschlossene Fälle der letzten 6 Monate (Trailhead, Stand 3.12.2026), bei 200 Fällen pro Monat nach rund 2–3 Monaten Betrieb.',
    ].join('\n\n'),
  },
  sourceLines: [],
  body: {
    months: [
      { no: 1, label: 'Monat 1 · Januar', text: 'Prozesse und KPI-Ziele festgelegt',
        gate: 'Prozesse, Zielwerte und Schwellen unterschrieben, ERP-Testzugang vorhanden',
        criterion: 'Soll-Prozesse Lead und Service, KPI-Zielwerte und Schwellen (Dubletten, Pilot) unterschrieben, ERP-Testzugang vorhanden', role: 'Sponsor' },
      { no: 2, label: 'Monat 2 · Februar', text: 'ERP-Schnittstelle getestet',
        gate: '150 Partner mit Aufträgen gelesen, 0 Abweichungen in 30 Stichproben',
        criterion: 'Alle 150 Partner mit Aufträgen und Öfen aus dem ERP gelesen, 30 Stichproben ohne Abweichung zum ERP, Ausfalltest (Retry, Fehlerliste) bestanden. Besteht M2 nicht: Export als Übergangslösung ([Risiko 1](#scene-21)).', role: 'IT / Data Owner' },
      { no: 3, label: 'Monat 3 · März', text: 'Partnerübersicht und Lead-Prozess',
        gate: '10 Testanfragen aus allen Kanälen zugewiesen, Vertretung greift',
        criterion: '10 Testanfragen aus Website, Messe, Aussendienst und Kampagne mit Dublettenprüfung, Zuweisung und Frist; bei Abwesenheit übernimmt die Stellvertretung', role: 'Process Owner Vertrieb' },
      { no: 4, label: 'Monat 4 · April', text: 'Service-Prozess',
        gate: '20 Testfälle inkl. Eskalation, jeder mit Zuständigkeit und Rückmeldung',
        criterion: '20 Testfälle per Formular und Mail, inkl. Eskalation, jeder mit Bestellbezug, Zuständigkeit und Rückmeldung an den Partner', role: 'Process Owner Service' },
      { no: 5, label: 'Monat 5 · Mai', text: 'Pilot: 8 Mitarbeitende, 10 Partner',
        gate: '0 kritische Fehler, alle Leads und Fälle zugewiesen, Antwortzeit gemessen',
        criterion: 'Pilot 4 Wochen: 0 kritische Fehler, jede Anfrage und jeder Fall hat eine Zuständigkeit, Median erste Antwort ≤ 1 AT', role: 'Lenkungsausschuss' },
      { no: 6, label: 'Monat 6 · Juni', text: 'Schulung, Abnahme, Übergabe in den Betrieb',
        gate: 'Alle 12 Nutzer geschult, Abnahme ohne kritische Mängel',
        criterion: 'Alle 12 Nutzer geschult, keine offenen kritischen Mängel, Abnahmeprotokoll unterschrieben, Betrieb an Super Trooper übergeben', role: 'Sponsor' },
    ],
    gateLabel: 'Freigabe',
    failRule: 'Pilotziel verfehlt: Ein kritischer Fehler stoppt den betroffenen Prozess, Nachtest im Monat 6. Entscheid: Lenkungsausschuss.',
    afterTitle: 'Danach · je eigener Entscheid des Sponsors',
    after: [
      { stage: 'Stufe 2', lines: [
        'Website mehrsprachig, Marketing-Journey vor der Heizsaison 2027',
        'Kosten: {A:rund CHF 60’000 einmalig + CHF 600/Monat|#backup-8}',
        'Freigabe: MVP abgenommen, Sprache und Opt-in aller aktiven Partner im CRM erfasst',
      ] },
      { stage: 'Stufe 3', lines: [
        'Partnerportal mit Bestellung ab 2028, braucht schreibende ERP-Schnittstelle',
        'Nutzen: {A:96 h → 38 h manuelle Erfassung/Monat|#backup-6}',
        'Kosten: {A:rund CHF 143’000 einmalig + CHF 4’950/Monat, davon CHF 3’750 Portal-Lizenzen|#backup-8}',
        'Freigabe: Ende 2027, eigener Business Case mit mind. 65 % Portalnutzung (Zusagen der Partner)',
      ] },
      { stage: 'KI-Pilot', lines: [
        'KI-Assistent im Service',
        'Start: mind. 400 abgeschlossene Servicefälle mit Dringlichkeit. Einsatz: alle drei Pilotziele erreicht',
      ] },
    ] as { stage: Stage; lines: string[] }[],
    link: { label: 'Kosten von Stufe 2 und 3 (B8)', href: '#backup-8' },
  },
});

export const s20 = scene({
  id: 'scene-20', label: '20', chapter: 'c5', theme: 'light', sourceSlides: [22],
  kicker: 'Kosten und Zusammenarbeit',
  title: 'Im Budget: CHF 145’000 einmalig, CHF 2’900 pro Monat', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: [] }],
  timing: { seconds: 90, estimated: true }, speaker: 'Josh',
  steps: ['Einmalig', 'Laufend', 'Luft zum Budget'],
  notes: {
    kernaussage: 'Beides im Budget, laufend mit nur CHF 100 Luft.',
    script: 'Die Pro Suite braucht für die ERP-Schnittstelle den API-Zugang als Zusatz (USD 25 je Nutzer), er ist eingerechnet. Offerte in CHF früh einholen. Folgekosten Portal (rund CHF 3’750/Monat) separat ausweisen.',
  },
  sourceLines: [],
  body: {
    oneOff: {
      head: ['Einmalig (MVP)', 'PT', 'CHF'],
      rows: [
        ['Discovery & Konzeption', '12', '16’800'],
        ['Sales Cloud: Partner & Lead', '15', '21’000'],
        ['Service Cloud: Fälle', '12', '16’800'],
        ['ERP-Integration', '24', '33’600'],
        ['Datenmigration & Dubletten', '9', '12’600'],
        ['Rechte, Sicherheit & Tests', '9', '12’600'],
        ['Schulung & Einführung', '8', '11’200'],
        ['Projektleitung', '7', '9’800'],
        ['Reserve (7,9 %)', '–', '{A:10’600|#backup-4}'],
      ],
      total: ['Total exkl. MWST', '{A:96|#backup-4}', '145’000'],
    } as Table,
    oneOffNote: 'Tagessatz {A:CHF 1’400|#backup-4} (Annahme). Die Reserve deckt vor allem den Export-Ausweg, falls die ERP-Schnittstelle nicht rechtzeitig steht ([Risiko 1](#scene-21)).',
    monthly: {
      head: ['Laufend pro Monat', 'CHF'],
      rows: [
        ['Salesforce Pro Suite · {A:12 Nutzer × 100|#backup-4}', '1’200'],
        ['API-Zugang (Zusatz zur Pro Suite) · {A:12 Nutzer × 25|#backup-4}', '300'],
        ['Integration & Monitoring', '400'],
        ['Betrieb & Support', '1’000'],
      ],
      total: ['Total', '2’900'],
    } as Table,
    headroom: [
      { value: 'CHF 5’000', label: 'Luft zum Budget von CHF 150’000 einmalig' },
      { value: 'CHF 100', label: 'Luft zum Budget von CHF 3’000 pro Monat', key: true },
    ] as Kpi[],
    drawer: {
      title: 'Rollen',
      items: [
        'Sponsor / Geschäftsleitung: Budget, Konflikte, Abnahme',
        'Process Owner Vertrieb & Service: Anforderungen, Pilotziele, Freigaben',
        'IT / Data Owner: Schnittstelle, Rechte, Datenqualität',
        'Key User: Tests, Schulung im Team',
        'Super Trooper: Projektleitung, Konfiguration, Integration, Betrieb',
        'Ihr Aufwand: 45 Personentage (10 Prozesse, 12 IT und Daten, 15 Tests und Pilot, 8 Schulung). Sie nehmen ab, wir übergeben in den Betrieb.',
      ],
    } as Drawer,
    link: { label: 'Kosten von Stufe 2 und 3 (B8)', href: '#backup-8' },
  },
});

export const s21 = scene({
  id: 'scene-21', label: '21', chapter: 'c5', theme: 'light', sourceSlides: [23],
  kicker: 'Risiken',
  title: 'Früh erkennen, klar zuständig', titleStatus: 'deck',
  pills: [],
  timing: { seconds: 75, estimated: true }, speaker: 'Josh',
  steps: ['Risiko 1', 'Risiko 2', 'Risiko 3', 'Risiko 4'],
  notes: {
    kernaussage: 'Vier Risiken, je mit Frühwarnzeichen, Massnahme und einer verantwortlichen Person.',
    script: 'Risiken 1 bis 3 betreffen die Umsetzung, Risiko 4 den Nutzen: die offene Annahme aus [Szene 2](#scene-2) (Werkzeug oder Besetzung). Die 5 % bei den Dubletten sind ein Vorschlag, festgelegt wird im Monat 1.',
  },
  sourceLines: [],
  body: {
    labels: { warning: 'Frühwarnzeichen', measure: 'Massnahme', owner: 'Verantwortlich' },
    risks: [
      { no: 1, title: 'ERP-Schnittstelle unklar', rating: 'Eintritt / Wirkung: mittel / hoch',
        warning: 'Kein Testzugang bis Ende Monat 1', measure: 'Technische Abklärung, Export als Ausweg, Entscheid im Monat 2', owner: 'IT / Data Owner (Kunde)' },
      { no: 2, title: 'Schlechte Datenqualität', rating: 'Eintritt / Wirkung: hoch / hoch',
        warning: 'Dubletten oder fehlende Referenzen über 5 %', measure: 'Datenprüfung und Bereinigung vor der Migration, Entscheid von Hand', owner: 'IT / Data Owner (Kunde)' },
      { no: 3, title: 'Tiefe Akzeptanz', rating: 'Eintritt / Wirkung: mittel / mittel',
        warning: 'Persönliche Excel-Listen bleiben in Gebrauch', measure: 'Mitgestaltung, Key User, Schulung, Sprechstunde im Pilot', owner: 'Process Owner Vertrieb und Service' },
      { no: 4, title: 'Nutzen bleibt aus', rating: 'Eintritt / Wirkung: mittel / hoch',
        warning: 'Antwort im Pilot über 1 AT, obwohl jede Anfrage sofort zugewiesen ist', measure: 'Lenkungsausschuss klärt: Werkzeug anpassen oder Besetzung in der Heizsaison', owner: 'Sponsor' },
    ],
    caption: 'Schwellen werden im Monat 1 gemeinsam festgelegt. Kritische Fehler bei Schnittstelle, Rechten oder Daten verhindern den Rollout. Zusätzlich beobachtet: Salesforce-Offerte in CHF, denn laufend bleiben nur CHF 100 Luft.',
  },
});

export const s22 = scene({
  id: 'scene-22', label: '22', chapter: 'c5', theme: 'dark', sourceSlides: [24],
  kicker: 'Unsere Empfehlung',
  title: 'Eine verlässliche Beziehung', titleStatus: 'deck',
  pills: [{ stage: 'MVP', reqs: [] }],
  timing: { seconds: 105, estimated: true }, speaker: 'Josh',
  steps: ['Empfehlung', 'Was wir heute von Ihnen brauchen', 'Schlusssatz'],
  notes: {
    kernaussage: 'Vier Standorte, 150 Partner, eine verlässliche Beziehung.',
    script: 'Klare Entscheidungsaufforderung (V4) und Callback auf Marco.',
  },
  sourceLines: [],
  body: {
    summary: 'MVP mit Partnerübersicht, Lead- und Service-Prozess und Anbindung ans ERP: in sechs Monaten, für CHF 145’000 einmalig und CHF 2’900 pro Monat.',
    target: 'Ziel: erste Antwort 4 → 1 Arbeitstag, unvollständige Servicefälle 35 → 17 %',
    asksTitle: 'Was wir heute von Ihnen brauchen',
    asks: [
      'MVP freigeben',
      'Sponsor und je eine verantwortliche Person für Vertrieb und Service benennen',
      'Bis Ende Januar Zugang zum ERP-Verantwortlichen',
    ],
    closing: 'Nächsten Oktober springt bei Marco wieder eine Scheibe. Diesmal weiss Caleira Bescheid.',
    image: { src: '/media/caleira-ofen.png', alt: 'Caleira-Ofen mit Feuer hinter der Scheibe' },
  },
});

// ─── Backup-Szenen (nicht im Hauptfortschritt) ──────────────────────────────

const backupBase = { chapter: null, theme: 'light' as Theme, titleStatus: 'deck' as const, pills: [] as StagePillGroup[], timing: { seconds: 0, estimated: false }, speaker: null, sourceLines: [] as string[] };

export const b1 = scene({
  ...backupBase, id: 'backup-1', label: 'B1', sourceSlides: [25],
  kicker: 'Anhang A', title: 'Nachweise R1–R8',
  steps: ['Nachweise'],
  notes: { kernaussage: 'Jede Anforderung R1–R8 hat eine Stufe, eine Szene und einen Demo-Schritt.', kernaussageDerived: true, script: '' },
  body: {
    head: ['ID', 'Anforderung', 'Stufe', 'Szenen', 'Demo-Schritt'],
    /** Spalte «Szenen» ersetzt die veraltete Spalte «Folie» aus dem Deck (siehe REVIEW.md). */
    rows: [
      { id: 'R1', name: 'Partnerübersicht', stage: 'MVP', scenes: ['#scene-4', '#scene-5', '#scene-6', '#scene-7'], demo: 'Kapitel 1: Partnerübersicht Bianchi Ofenbau' },
      { id: 'R2', name: 'Lead und Verkaufschance', stage: 'MVP', scenes: ['#scene-4', '#scene-5', '#scene-6', '#scene-7', '#scene-18'], demo: 'Kapitel 1: Lead, Kriterien, Zuweisung, Vertretung, Umwandlung' },
      { id: 'R3', name: 'Marketing Journey', stage: 'Stufe 2', scenes: ['#scene-8', '#scene-9'], demo: 'Kapitel 2: Segment, Auslösen, Mail, Abmeldung' },
      { id: 'R4', name: 'B2B-Bestellung', stage: 'Stufe 3', scenes: ['#scene-10', '#scene-11', '#scene-12', '#backup-6'], demo: 'Kapitel 3: Katalog, Warenkorb, ERP-Ausfall, Retry, Status' },
      { id: 'R5', name: 'Serviceprozess', stage: 'MVP', scenes: ['#scene-13', '#scene-14', '#scene-15', '#backup-7'], demo: 'Kapitel 4: Fall, Rückfrage, Zuweisung, Eskalation, Abschluss' },
      { id: 'R6', name: 'Website und Inhalte', stage: 'Stufe 2', scenes: ['#scene-3', '#scene-4', '#scene-5', '#scene-6'], demo: 'Kapitel 1, Tab Website: Partner- und Endkundenseite, Händlersuche, CMS' },
      { id: 'R7', name: 'Systeme und Daten', stage: 'MVP', scenes: ['#scene-3', '#scene-17'], demo: 'Datenfluss-Band, Tab ERP & Integration' },
      { id: 'R8', name: 'KI-Entscheid', stage: 'KI-Pilot', scenes: ['#scene-13', '#scene-16', '#backup-7'], demo: 'Kapitel 4: KI-Vorschlag im Fall und im Formular-Link · Vergleich in [Szene 16](#scene-16)' },
    ] as { id: Req; name: string; stage: Stage; scenes: string[]; demo: string }[],
    dependencies: 'Abhängigkeiten: R7 vor R1 und R5 (ERP-Referenzen) · R1 vor R3 (Kontakte, Einwilligungen) · R7 schreibend erst für R4 · R5 liefert Falldaten für R8',
  },
});

export const b2 = scene({
  ...backupBase, id: 'backup-2', label: 'B2', sourceSlides: [26],
  kicker: 'Anhang · Übersicht für das Team', title: 'Was kommt wann: R1–R8 nach Stufen',
  steps: ['MVP', 'Stufe 2', 'Stufe 3', 'KI-Pilot'],
  notes: { kernaussage: 'Was kommt wann: R1–R8 nach Stufen.', kernaussageDerived: true, script: '' },
  body: {
    stages: [
      { stage: 'MVP', reqs: ['R1', 'R2', 'R5', 'R7'], when: 'Januar bis Juni 2027', text: 'CHF 145’000 einmalig + 2’900/Monat. M1 Prozesse · M2 ERP-Schnittstelle · M3 R1, R2 · M4 R5 · M5 Pilot · M6 Abnahme',
        items: [
          { id: 'R1', name: 'Partnerübersicht', lines: ['Sales Cloud als zentrale Partnerakte: Kontakte, zuständige Person, Stellvertretung. Bestellungen und Öfen aus dem ERP, Servicefälle verknüpft. Sprache und Opt-in im CRM.'] },
          { id: 'R2', name: 'Lead und Verkaufschance', lines: ['Jede Anfrage wird ein Lead: Dublettenprüfung, fünf Kriterien, menschlicher Entscheid. Zuweisung mit Frist und Stellvertretung.', 'Ziel: 4 → 1 AT bis zur persönlichen Antwort'] },
          { id: 'R5', name: 'Serviceprozess', lines: ['Pflichtformular mit Bestellung und Fotos, bei Mail sofort Rückfrage mit Link. Zuweisung nach Regel, Eskalation, Status-Mails.', 'Ziel: 35 → 17 % unvollständige Fälle'] },
          { id: 'R7', name: 'Systeme und Daten', lines: ['ERP führend für Produkte, Preise, Partner und Aufträge, Salesforce für Leads und Fälle. Im MVP nur lesend aus dem ERP. Transaktions-ID, Retry, Rechte nach Rolle.'] },
        ] },
      { stage: 'Stufe 2', reqs: ['R3', 'R6'], when: 'Nach dem MVP, vor der Heizsaison 2027', text: 'Rund CHF 60’000 + 600/Monat. Freigabe nach der MVP-Abnahme',
        items: [
          { id: 'R3', name: 'Marketing-Journey', when: 'erste Mail am 6. August 2027', lines: ['Heizsaison-Mail an aktive Partner mit Opt-in, 90 Tage ohne Bestellung. Max. 1 Mail pro 14 Tage, Stopp bei Bestellung, Kontrollgruppe.'] },
          { id: 'R6', name: 'Website und Inhalte', when: 'vor der Heizsaison 2027', lines: ['DE · IT · FR, getrennt für Partner und Endkunden. Ratgeber führen zur Händlersuche, die Partnerseite zur Partneranfrage. Inhalte im CMS.'] },
        ] },
      { stage: 'Stufe 3', reqs: ['R4'], when: 'Entscheid Ende 2027, live ab 2028', text: 'Rund CHF 143’000 + 4’950/Monat. Eigener Business Case',
        items: [
          { id: 'R4', name: 'B2B-Bestellung', when: 'ab 2028', lines: ['Partnerportal mit Login, Partnerpreisen und Warenkorb. Übergabe ans ERP mit Transaktions-ID, Status und Bestellhistorie. Bei ERP-Ausfall Warteschlange, kein Doppelauftrag.', 'Nutzen: 40 → 16 % manuelle Übertragung, 96 h → 38 h pro Monat', 'Voraussetzung: schreibende ERP-Schnittstelle, Enterprise-Edition.', 'Freigabe: eigener Business Case mit mind. 65 % Portalnutzung (Zusagen der Partner)'] },
        ] },
      { stage: 'KI-Pilot', reqs: ['R8'], when: 'Nach dem MVP, ab 400 abgeschlossenen Fällen', text: 'Nutzung ca. USD 28/Monat + höhere Edition, Offerte vor dem Pilot',
        items: [
          { id: 'R8', name: 'KI-Entscheid', when: 'Pilot nach dem MVP', lines: ['Im MVP ohne KI. Pilot mit 100 echten Fällen: KI schlägt Bestellung und Dringlichkeit vor, Marco bestätigt. Über Garantie entscheidet immer der Service.', 'Einsatz nur bei allen drei Zielen: ≥ 90 % Bestellung richtig, 0 dringende Fälle übersehen, −20 % Zeit bis Fall vollständig', 'Voraussetzung: 400 abgeschlossene Fälle aus R5, Enterprise-Edition'] },
        ] },
    ] as { stage: Stage; reqs: Req[]; when: string; text: string; items: { id: Req; name: string; when?: string; lines: string[] }[] }[],
    dependencies: 'Abhängigkeiten: R7 vor R1 und R5 (ERP-Daten) · R1 vor R3 (Sprache, Opt-in) · R7 schreibend erst für R4 · R5 liefert Falldaten für R8. Details: [MVP und Roadmap](#scene-19) und [Kosten von Stufe 2 und 3](#backup-8).',
  },
});

export const b3 = scene({
  ...backupBase, id: 'backup-3', label: 'B3', sourceSlides: [27],
  kicker: 'Anhang · Vorbereitung für Fragen', title: 'Was funktioniert wann? Die Journeys je Ausbaustufe',
  steps: ['Nur MVP', '+ Stufe 2', 'Zielbild'],
  notes: { kernaussage: 'Fehlt eine Stufe noch, läuft der Schritt wie heute oder über die persönliche Ansprechperson.', kernaussageDerived: true, script: '' },
  body: {
    columns: [
      { stage: 'MVP', title: 'Nur MVP · ab Juli 2027', sub: 'R1 · R2 · R5 · R7' },
      { stage: 'Stufe 2', title: '+ Stufe 2 · Heizsaison 2027', sub: 'R3 · R6, KI-Pilot ab ca. Herbst' },
      { stage: 'Stufe 3', title: 'Zielbild · ab 2028', sub: '+ R4 Partnerportal, KI nach Pilot' },
    ] as { stage: Stage; title: string; sub: string }[],
    rows: [
      { journey: 'Partner gewinnen', reqs: 'R1 · R2 · R6', cells: [
        'Anfrage über das Formular auf der bestehenden Website, Messe, Aussendienst oder Kampagne → Lead in Salesforce. Dublettenprüfung, fünf Kriterien, Zuweisung an Giulia mit Frist, Luca vertritt. Die ERP-Nummer wird manuell angelegt.',
        'Neu: Website DE · IT · FR mit eigener Partnerseite. Marco fragt in seiner Sprache an, Endkunden finden Partner über die Händlersuche. Im CRM wie im MVP.',
        'Wie Stufe 2. Neu: Neue Partner erhalten zum Start ihren Zugang zum Partnerportal.',
      ] },
      { journey: 'Heizsaison-Mail', reqs: 'R3', cells: [
        'Noch keine automatische Mail. Die Partnerbetreuung meldet sich wie heute selbst, sieht aber in der Partnerübersicht, wer lange nicht bestellt hat. Sprache und Opt-in werden im CRM erfasst.',
        'Neu: Mail am 6. August in Marcos Sprache, im Namen von Giulia. Bestellen: Marco antwortet auf die Mail, Giulia erfasst im ERP. Stopp bei Bestellung, Abmeldung wirkt sofort.',
        'Gleiche Mail, aber der Link führt direkt in den Katalog des Partnerportals. Marco bestellt selbst.',
      ] },
      { journey: 'Bestellung', reqs: 'R4', cells: [
        'Wie heute: per Mail, Telefon oder Excel, 40 % erfasst der Innendienst von Hand im ERP (96 h/Monat). Neu: Giulia sieht Bestellungen und Status aus dem ERP in Salesforce.',
        'Wie im MVP. Die Heizsaison-Mail bringt die Bestellungen früher, die Handarbeit bleibt.',
        'Neu: Partnerportal mit Login, Partnerpreisen und Warenkorb. Übergabe ans ERP mit Transaktions-ID, Marco sieht den Status selbst. 96 h → 38 h Handarbeit pro Monat.',
      ] },
      { journey: 'Servicefall', reqs: 'R5 · R8', cells: [
        'Pflichtformular per Link oder auf der Website. Kommt eine Mail, entsteht der Fall automatisch und die Rückfrage mit Link geht sofort raus. Zuweisung an Sofia, Eskalation an David, Status-Mails.',
        'Wie im MVP. Neu im KI-Pilot (nach 400 abgeschlossenen Fällen): KI trägt die Bestellung aus der Mail vor und schlägt die Dringlichkeit vor, Marco bestätigt.',
        'KI im Einsatz, wenn der Pilot alle drei Ziele erreicht. Neu: Marco sieht Fälle und Status im Partnerportal.',
      ] },
    ],
    footer: 'So antworten: Die Story zeigt das Zielbild. Fehlt eine Stufe noch, läuft der Schritt wie heute oder über die persönliche Ansprechperson. Der Ablauf bricht nie ab.',
  },
});

export const b4 = scene({
  ...backupBase, id: 'backup-4', label: 'B4', sourceSlides: [28],
  kicker: 'Anhang B', title: 'Annahmen, Quellen und KI-Nutzung',
  steps: ['Übersicht'],
  notes: { kernaussage: 'Was aus dem Case kommt, was wir annehmen und wo KI geholfen hat.', kernaussageDerived: true, script: '' },
  body: {
    assumptionsTitle: 'Zusatzannahmen (nicht aus dem Case)',
    assumptions: [
      'Figuren und Betriebe (Marco Bianchi, Giulia Rossi usw.) sind Demo-Figuren',
      'Tagessatz CHF 1’400: Mittelwert aus rund CHF 150–200 pro Stunde bei Schweizer Agenturen und Salesforce-Partnern (CHF 175 × 8 h)',
      '96 Personentage, Reserve CHF 10’600',
      'Salesforce Pro Suite CHF 100 plus API-Zugang CHF 25 je Nutzer und Monat, 12 Nutzer',
      'KPI-Ziele: 1 AT, 6 neue Partner, 17 % unvollständige Servicefälle – Festlegung im Monat 1',
      'Annahmen und Rechnungen je Journey: [B5](#backup-5), [B6](#backup-6), [B7](#backup-7)',
      'Kosten Stufe 2 und 3: Herleitung in [B8](#backup-8)',
      'Automatisierung Bestellungen: Szenarien 30 / 60 / 90 %',
      'Portal-Lizenzen rund CHF 3’750/Monat für 150 Partner',
      'Segmentgrösse, Partnerpreise und Demo-Zeiten sind Beispielwerte',
    ],
    sourcesTitle: 'Quellen',
    sources: [
      'FHGR Pitch-Case 2026 und Bewertungsraster Pitch 2026',
      'Vorlesungen 1–4 Digital Relationship Management',
      'Salesforce-Listenpreise (Stand 13.11.2026, Offerte ausstehend)',
      'Salesforce: Agentforce Pricing und Flex Credits, Customer Service AI Pricing, Einstein Trust Layer, Hyperforce Schweiz (Stand 26.11.2026)',
      'Oldroyd, McElheran, Elkington (2011), Harvard Business Review',
      'Iflexion, Fallstudie HVAC-Hersteller',
      'Tagessatz: beyondweb.ch (100 Schweizer Webagenturen, Ø CHF 166/h), clutch.co (Salesforce-Partner Schweiz)',
    ],
    aiTitle: 'KI-Nutzung in der Vorbereitung',
    ai: 'Claude für Struktur, Textentwürfe, klickbaren Prototyp und Rechnungen. Alle Inhalte vom Team geprüft und verantwortet. Ablauf: [B9](#backup-9)',
  },
});

export const b5 = scene({
  ...backupBase, id: 'backup-5', label: 'B5', sourceSlides: [29],
  kicker: 'Anhang B', title: 'Annahmen zur Partnergewinnung (Journey 1)',
  steps: ['Annahmen'],
  notes: { kernaussage: 'Annahmen zur Partnergewinnung (Journey 1).', kernaussageDerived: true, script: '' },
  body: {
    sections: [
      { title: 'Basis · Quelle: Case', lines: [
        '80 Partneranfragen pro Monat, davon 20 qualifiziert',
        '4 neue Partner nach 90 Tagen, also 20 % der qualifizierten Anfragen',
        'Erste persönliche Antwort heute: Median 4 Arbeitstage',
      ] },
      { title: 'KPI 1 · Erste Antwort · Quelle: eigene Annahme', lines: [
        'Definition: Anfrageeingang bis dokumentierte persönliche Antwort, ohne automatische Bestätigung',
        'Ziel: Median 1 Arbeitstag (−75 %)',
        'Annahme: Jede Anfrage wird sofort zugewiesen, mit Frist 1 AT und Stellvertretung bei Abwesenheit',
        'Offen: Liegt die langsame Antwort am Werkzeug oder an der Besetzung in der Heizsaison? Das messen wir im Pilot',
      ] },
      { title: 'KPI 2 · Neue Partner · Quelle: eigene Annahme', lines: [
        'Definition: Anfrageeingang bis aktive ERP-Partnernummer, je Monatskohorte, nach vollen 90 Tagen',
        'Ziel: 6 statt 4 neue Partner pro Monatskohorte',
        'Annahme: gleich viele qualifizierte Anfragen wie heute (20)',
        'Rechnung: 4 ÷ 20 = 20 % → 6 ÷ 20 = 30 % Abschlussquote',
      ] },
      { title: 'Nutzenrechnung · Quelle: eigene Annahme', lines: [
        'Annahme: +2 Partner pro Monat, also bis zu +24 Partner pro Jahr',
        'Offen: Umsatz je Partner, Klärung mit Caleira im Monat 1',
        'Rechenhilfe: CHF 34’800 laufende Kosten pro Jahr ÷ 24 Partner ≈ CHF 1’450 Deckungsbeitrag je neuem Partner und Jahr. Ab diesem Wert trägt das Wachstum die laufenden Kosten',
        'Sensitivität: nur +1 Partner pro Monat → CHF 2’900 je Partner und Jahr',
        'Vereinfacht: volles Jahr, einmalige Kosten nicht eingerechnet',
      ] },
    ] as Card[],
    sources: 'FHGR Pitch-Case 2026 (Basiswerte) · Laufende Kosten: [Kosten und Zusammenarbeit](#scene-20) · Externe Referenz zum Tempo: Oldroyd, McElheran, Elkington (2011), The Short Life of Online Sales Leads, Harvard Business Review',
  },
});

export const b6 = scene({
  ...backupBase, id: 'backup-6', label: 'B6', sourceSlides: [30],
  kicker: 'Anhang B', title: 'Annahmen zur Bestellung (Journey 2)',
  steps: ['Annahmen'],
  notes: { kernaussage: 'Annahmen zur Bestellung (Journey 2).', kernaussageDerived: true, script: '' },
  body: {
    sections: [
      { title: 'Basis · Quelle: Case', lines: [
        '1’200 Bestellungen pro Monat, davon 40 % manuell ins ERP übertragen (480)',
        'Aufwand je manueller Bestellung: 12 Min., also 96 h pro Monat',
        'Interner Kapazitätswert: CHF 60 pro Stunde',
      ] },
      { title: 'KPI · Quelle: eigene Annahme', lines: [
        'Definition: Anteil Bestellungen pro Monat, die von Hand ins ERP übertragen werden',
        'Ziel: 16 %, ab Stufe 3 mit Partnerportal (nicht im MVP)',
        'Annahme: 60 % der heute manuellen Bestellungen laufen künftig übers Portal (gleiche Annahme wie Journey 3)',
        'Rechnung: 40 % × (1 − 0,6) = 16 % (192 statt 480 Bestellungen)',
        'Verbleibender Aufwand: 192 × 12 Min. = 2’304 Min. ≈ 38 h pro Monat (statt 96 h)',
        'Sensitivität: 30 % Portalnutzung → 28 %, 90 % → 4 %',
      ] },
      { title: 'Nutzenrechnung · Quelle: eigene Annahme', lines: [
        'Annahme: Portalbestellungen gehen ohne Handarbeit ins ERP (Übergabe mit Transaktions-ID)',
        'Rechnung: 288 × 12 Min. = 3’456 Min. = 57,6 h × CHF 60 ≈ CHF 3’456 pro Monat',
        'Sensitivität: 30 % → CHF 1’728, 90 % → CHF 5’184, volle Nutzung CHF 5’760',
        'Kapazitätswert, keine Kosteneinsparung',
      ] },
      { title: 'Gegenrechnung Portal · Quelle: eigene Annahme', lines: [
        'Portal-Lizenzen rund CHF 3’750 pro Monat für 150 Partner (Offerte ausstehend)',
        'Rechnung: CHF 3’750 ÷ CHF 60 = 62,5 h ≈ 313 von 480 Bestellungen. Erst ab rund 65 % Portalnutzung deckt die frei werdende Zeit die Lizenzen, sofern die frei werdende Zeit wertschöpfend genutzt wird. Die Lizenzen sind echte Kosten, die Zeit ist nur ein Kapazitätswert',
        'Entscheid: Das Portal bekommt vor Stufe 3 einen eigenen Business Case',
      ] },
    ] as Card[],
    sources: 'FHGR Pitch-Case 2026 (Basiswerte) · Portal-Lizenzen: Annahme Anhang B, Offerte ausstehend',
  },
});

export const b7 = scene({
  ...backupBase, id: 'backup-7', label: 'B7', sourceSlides: [31],
  kicker: 'Anhang B', title: 'Annahmen zum Servicefall (Journey 3)',
  steps: ['Annahmen'],
  notes: { kernaussage: 'Annahmen zum Servicefall (Journey 3).', kernaussageDerived: true, script: '' },
  body: {
    sections: [
      { title: 'Basis · Quelle: Case', lines: [
        '200 Servicefälle pro Monat, davon 35 % bei Eingang unvollständig (70 Fälle)',
        'Klärung heute: Median 6 Arbeitstage',
        'Interner Kapazitätswert: CHF 60 pro Stunde',
      ] },
      { title: 'KPI · Quelle: eigene Annahme', lines: [
        'Definition: Anteil Fälle pro Monat, bei denen bei Eingang eine Rückfrage nötig ist',
        'Ziel: 17 %',
        'Annahme: 60 % der Fälle kommen künftig übers Pflichtformular (gleiche Annahme wie Journey 2)',
        'Annahme: Übers Formular sind noch 5 % unvollständig (z. B. unbrauchbares Foto)',
        'Annahme: Per Mail oder Telefon bleibt die Quote bei 35 %',
        'Rechnung: 0,6 × 5 % + 0,4 × 35 % = 17 % (34 statt 70 Fälle)',
        'Sensitivität: 50 % Formularnutzung → 20 %, 80 % → 11 %',
      ] },
      { title: 'Nutzenrechnung · Quelle: eigene Annahme', lines: [
        'Annahme: Heutiger Aufwand je unvollständigem Fall (Rückfrage, Nachfassen, Übertragen): 20 Min.',
        'Annahme: Restaufwand mit automatischer Rückfrage: 5 Min. pro Fall',
        'Rechnung: 36 × 20 Min. + 34 × 15 Min. = 1’230 Min. ≈ 20,5 h × CHF 60 ≈ CHF 1’230 pro Monat',
        'Sensitivität: Restaufwand 10 Min. → CHF 1’060, kein Restaufwand → CHF 1’400',
        'Kapazitätswert, keine Kosteneinsparung',
      ] },
      { title: 'KI-Pilot · Quelle: eigene Annahme und Salesforce', lines: [
        'Vorschläge unter 80 % Sicherheit bleiben leer',
        'Pilotziele: ≥ 90 % Bestellung richtig vorgeschlagen, 0 übersehene dringende Fälle, −20 % Zeit bis Fall vollständig (vs. Fälle ohne KI)',
        'Kontrolle: Partner bestätigt jeden Vorschlag, Entscheid über Garantie immer durch den Service',
        'Produkt: Agentforce for Service (Case Classification, Prompt Builder)',
        'Nutzung: USD 0.10 pro Aktion × (200 Fälle + 80 Mails) ≈ USD 28/Monat',
        'Daten: Speicherung in der Schweiz (Hyperforce). Sprachmodell speichert nichts und trainiert nicht mit den Daten (Trust Layer)',
        'Voraussetzung: Case Classification und Agentforce erst ab Enterprise (USD 175 statt 125 je Nutzer). Mehrkosten über dem Monatsbudget, darum eigener Entscheid nach dem Pilot. Offen: Modellverarbeitung in der Region, Offerte ausstehend',
      ] },
    ] as Card[],
    sources: 'Quellen KI-Pilot (Stand 26.11.2026): salesforce.com/agentforce/pricing · salesforce.com/service/ai/pricing · developer.salesforce.com/docs/ai/agentforce/guide/trust.html · salesforce.com/eu/products/hyperforce-switzerland',
  },
});

export const b8 = scene({
  ...backupBase, id: 'backup-8', label: 'B8', sourceSlides: [32],
  kicker: 'Anhang B', title: 'Annahmen zu den Kosten von Stufe 2 und 3',
  steps: ['Kosten'],
  notes: { kernaussage: 'Annahmen zu den Kosten von Stufe 2 und 3.', kernaussageDerived: true, script: '' },
  body: {
    stage2: {
      title: 'Stufe 2 · Website und Marketing-Journey',
      oneOff: {
        head: ['Stufe 2 · einmalig', 'PT', 'CHF'],
        rows: [
          ['Konzept Website, Zielgruppen und Inhalte', '4', '5’600'],
          ['Website DE · IT · FR im CMS, Händlersuche (R6)', '14', '19’600'],
          ['Marketing-Journey mit Stoppregeln, Abmeldung (R3)', '9', '12’600'],
          ['Tests, Schulung Marketing und Redaktion', '4', '5’600'],
          ['Projektleitung', '3', '4’200'],
          ['Übersetzung IT und FR (extern)', '–', '7’200'],
          ['Reserve (10 %)', '–', '5’480'],
        ],
        total: ['Total exkl. MWST', '34', '60’280'],
      } as Table,
      monthly: {
        head: ['Stufe 2 · zusätzlich pro Monat', 'CHF'],
        rows: [
          ['Pro Suite inkl. API · 2 Marketing-Nutzer × 125', '250'],
          ['CMS: Sprachversionen und Hosting', '150'],
          ['Übersetzung neuer Inhalte (Pauschale)', '200'],
        ],
        total: ['Total', '600'],
      } as Table,
      notes: [
        'Tagessatz: CHF 1’400 wie im MVP ([Szene 20](#scene-20))',
        'Übersetzung: rund 12’000 Wörter × 2 Sprachen × CHF 0.30, Offerte ausstehend',
        'Mails: Die Pro Suite enthält 2’000 Mails pro Monat. Die Journey bleibt auch im Maximum unter 1’000, darum keine Marketing-Lizenz (Marketing Cloud Growth: USD 1’500/Monat)',
      ],
    },
    stage3: {
      title: 'Stufe 3 · Partnerportal mit Bestellung',
      oneOff: {
        head: ['Stufe 3 · einmalig', 'PT', 'CHF'],
        rows: [
          ['Feinkonzept, Business Case, Wechsel auf Enterprise', '7', '9’800'],
          ['Portal: Rollen, nur eigene Daten, DE · IT · FR', '10', '14’000'],
          ['Katalog, Partnerpreise, Warenkorb, Status (R4)', '28', '39’200'],
          ['Schreibende ERP-Schnittstelle, Transaktions-ID', '20', '28’000'],
          ['Tests, Pilot mit 10 Partnern, Onboarding aller 150', '16', '22’400'],
          ['Projektleitung', '8', '11’200'],
          ['Reserve (15 %, schreibende Schnittstelle)', '–', '18’690'],
        ],
        total: ['Total exkl. MWST', '89', '143’290'],
      } as Table,
      monthly: {
        head: ['Stufe 3 · zusätzlich pro Monat', 'CHF'],
        rows: [
          ['Portal-Lizenzen · 150 Partner × 25', '3’750'],
          ['Wechsel auf Enterprise · 14 Nutzer × 50', '700'],
          ['Betrieb Portal und schreibende Schnittstelle', '500'],
        ],
        total: ['Total', '4’950'],
      } as Table,
      notes: [
        'Lizenzen: Listenpreise in USD, 1:1 in CHF gerechnet. Keine B2B-Commerce-Lizenz, sie kostet einen Anteil am Umsatz',
        'Offen: Das Portal (Experience Cloud) gibt es nicht in der Professional Edition, der Basis der Pro Suite. Darum Enterprise (USD 175 statt 125), gilt auch für den KI-Pilot. Offerte vor Stufe 3',
        'Gegenrechnung: CHF 4’950 ÷ CHF 60 = 82,5 h. Das deckt die frei werdende Zeit erst ab rund 86 % Portalnutzung (nur Lizenzen: 65 %, [B6](#backup-6))',
      ],
    },
    overall: 'Gesamtbild: einmalig MVP CHF 145’000 + Stufe 2 rund 60’000 + Stufe 3 rund 143’000. Laufend nach Stufe 3 rund CHF 8’450 pro Monat (2’900 + 600 + 4’950), KI-Pilot nicht eingerechnet.',
    sources: 'Quellen (Stand 03.12.2026): salesforce.com: Pro Suite, Partner Cloud Pricing, Marketing Cloud Next Pricing, B2B Commerce Pricing · salesforceben.com: Experience Cloud Licenses',
  },
});

export const b9 = scene({
  ...backupBase, id: 'backup-9', label: 'B9', sourceSlides: [], titleStatus: 'proposal',
  kicker: 'Anhang C', title: 'So haben wir gearbeitet',
  steps: ['Ablauf'],
  notes: { kernaussage: 'KI hat beschleunigt, das Team hat entschieden und geprüft.', kernaussageDerived: true, script: 'Nur auf Nachfrage zeigen. Brücke zu Szene 16: dieselbe Regel wie im KI-Pilot.' },
  body: {
    steps: [
      { text: 'Case und Raster analysiert', actor: 'Team' },
      { text: 'Deck als einzige Quelle für alle Zahlen', actor: 'Team · mit Claude' },
      { text: 'Klickbarer Prototyp der Abläufe', actor: 'Team · mit Claude' },
      { text: 'Web-Präsentation gebaut, dann neu gestaltet', actor: 'Claude Code · Team prüft' },
      { text: 'Validiert: Zahlen gegen das Deck geprüft', actor: 'Team' },
    ] as Step[],
    cards: [
      { title: 'Was die KI gemacht hat', lines: ['Struktur und Textentwürfe', 'Code für Web-Präsentation und Prototyp', 'Rechnungen aufbereitet'] },
      { title: 'Was das Team verantwortet', lines: ['Alle Zahlen und Empfehlungen', 'KI ändert keine Zahlen, Unklares geht ans Team', 'Freigabe jeder Szene'] },
      { title: 'Automatisch geprüft', lines: ['Kontrast mind. 4,5\u00a0:\u00a01, Schrift mind. 11\u00a0px', 'Kein Text läuft über, läuft offline', 'Rechner ergibt die Werte im Deck'] },
    ] as Card[],
    principle: { kicker: 'Grundsatz', text: 'Wie im [KI-Pilot](#scene-16): Die KI schlägt vor, Menschen entscheiden.' } as Statement,
  },
});

// ─── Listen für Navigation, Übersicht und Presenter ─────────────────────────

export const MAIN_SCENES: SceneBase[] = [
  s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11,
  s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22,
];

export const BACKUP_SCENES: SceneBase[] = [b1, b2, b3, b4, b5, b6, b7, b8, b9];

// ─── Rechner (Szene 18) ─────────────────────────────────────────────────────
// Formeln aus dem Anhang (B5, B7). Bei Standardwerten muss der Rechner exakt das Deck ergeben:
// 17 % · 34 Fälle · CHF 1’230 · CHF 1’450 je Partner und Jahr.

export const CALCULATOR = {
  title: 'Nutzenrechner',
  label: 'Kapazitätswert, keine Kostensenkung.',
  inputs: {
    formularnutzung: { label: 'Formularnutzung', unit: '%', default: 60, min: 30, max: 90, step: 10 },
    restaufwand: { label: 'Restaufwand je Fall', unit: 'Min.', default: 5, presets: [0, 5, 10] },
    partnerProMonat: { label: 'Zusätzliche Partner pro Monat', unit: '', default: 2, min: 1, max: 5, step: 1 },
  },
  constants: {
    servicefaelleProMonat: 200,
    quoteFormular: 0.05, // über das Formular noch unvollständig
    quoteMailTelefon: 0.35, // per Mail oder Telefon
    unvollstaendigHeute: 70, // 35 % von 200
    minutenJeFallHeute: 20,
    chfProStunde: 60,
    laufendeKostenProJahr: 34_800, // CHF 2’900 × 12
  },
} as const;

// ─── Quellen & Backup (Modal) ───────────────────────────────────────────────

export const SOURCES: { text: string; url?: string }[] = [
  { text: 'FHGR Pitch-Case 2026 und Bewertungsraster Pitch 2026' },
  { text: 'Vorlesungen 1–4 Digital Relationship Management' },
  { text: 'Oldroyd, McElheran, Elkington (2011): The Short Life of Online Sales Leads, Harvard Business Review', url: 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads' },
  { text: 'Iflexion: Salesforce Manufacturing CRM (Fallstudie HVAC-Hersteller), externer Anbieterbericht', url: 'https://www.iflexion.com/portfolio/salesforce-manufacturing-crm' },
  { text: 'Salesforce-Listenpreise (Stand 13.11.2026, Offerte ausstehend)' },
  { text: 'Salesforce: Agentforce Pricing (Stand 26.11.2026)', url: 'https://www.salesforce.com/agentforce/pricing' },
  { text: 'Salesforce: Customer Service AI Pricing (Stand 26.11.2026)', url: 'https://www.salesforce.com/service/ai/pricing' },
  { text: 'Salesforce: Einstein Trust Layer (Stand 26.11.2026)', url: 'https://developer.salesforce.com/docs/ai/agentforce/guide/trust.html' },
  { text: 'Salesforce: Hyperforce Schweiz (Stand 26.11.2026)', url: 'https://www.salesforce.com/eu/products/hyperforce-switzerland' },
  { text: 'Salesforce: Pro Suite, Partner Cloud Pricing, Marketing Cloud Next Pricing, B2B Commerce Pricing (Stand 03.12.2026)' },
  { text: 'salesforceben.com: Experience Cloud Licenses (Stand 03.12.2026)' },
  { text: 'Trailhead: Case Classification, mind. 400 abgeschlossene Fälle (Stand 3.12.2026)' },
  { text: 'Tagessatz: beyondweb.ch (100 Schweizer Webagenturen, Ø CHF 166/h), clutch.co (Salesforce-Partner Schweiz)' },
  { text: 'Systemrollen, Demo-Figuren, Kanäle und Ausbaustufen: bereitgestellte Originalpräsentation' },
];

export const AI_DISCLOSURE = 'KI-Nutzung in der Vorbereitung: Claude für Struktur, Textentwürfe, klickbaren Prototyp und Rechnungen. Alle Inhalte vom Team geprüft und verantwortet.';

export const DOWNLOADS: { label: string; href: string }[] = [
  { label: 'Pitch als PDF (alle Szenen und Backup)', href: '/Caleira_PartnerConnect_Pitch.pdf' },
];
