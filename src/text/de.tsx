import { PageLink } from '../components';
import type { TranslatedMeta } from '../site';
import type { CalculatorText } from './calculator';
import type { HomeCopy } from './home';

const meta: TranslatedMeta = {
  home: {
    title: 'Abo-Manager für Android: Abos im Blick | Recurr',
    socialTitle: 'Recurr: alle deine Abos an einem Ort.',
    description: 'Behalte mit Recurr deine Abos im Blick: Erinnerungen vor jeder Verlängerung und vor dem Ende von Testphasen, alle Ausgaben auf einen Blick, ohne Bankkonto.',
  },
  calculator: {
    title: 'Abo-Kostenrechner: Kosten pro Monat und Jahr | Recurr',
    description: 'Kostenloser Abo-Rechner. Rechne wöchentliche, monatliche und jährliche Abos zusammen und sieh, was sie pro Monat, pro Jahr und pro Tag kosten.',
  },
  requiresJavaScript: 'Benötigt JavaScript',
};

const home: HomeCopy = {
  heroTitle: <>Abo-Manager <em>für Android.</em></>,
  heroText: 'Recurr erinnert dich vor jeder Verlängerung und vor der ersten Abbuchung nach einer Testphase. Außerdem siehst du, was deine Abos pro Monat und Jahr kosten. Ein Bankkonto musst du nicht verknüpfen.',
  heroNote: 'Kostenlos herunterladen. Premium zahlst du nur einmal.',
  calendarAlt: 'Verlängerungskalender in Recurr',
  listAlt: 'Abo-Liste in Recurr',

  showcaseTitle: <>Deine Abos,<br /><span className="heading-accent">klar im Blick.</span></>,
  showcaseAlt: name => `Recurr-Ansicht: ${name}`,
  showcase: [
    ['Abos', 'Sieh deine monatliche Summe und die Dienste dahinter, alles in einer Liste.'],
    ['Verlängerungskalender', 'Wähle einen Tag und sieh, welche Zahlungen anstehen und wie viel fällig wird.'],
    ['Ausgabenanalyse', 'Vergleiche deine Ausgaben nach Kategorie und sieh, was in einem Jahr zusammenkommt.'],
    ['Zahlungsverlauf', 'Öffne ein Abo und sieh frühere Zahlungen, die Gesamtausgaben und die nächste Abbuchung.'],
  ],

  noBankTitle: <>Abos verwalten, ohne <span className="heading-accent">dein Bankkonto zu verknüpfen.</span></>,
  noBankText: 'Manche Apps lesen deine Umsätze aus, um deine Abos zu finden. Bei Recurr trägst du jedes Abo selbst ein und bestimmst, was die App weiß.',
  noBankLink: [
    ['Trag ein, was du bezahlst', 'Wähle aus über 130 vorbereiteten Diensten, leg eigene an oder importiere eine CSV-Datei. Zu jedem Abo gehören ein Preis, ein Abrechnungszeitraum und das nächste Zahlungsdatum.', 'So findest du deine Abos und behältst sie im Blick'],
    ['Sieh, was zusammenkommt', 'Recurr rechnet wöchentliche, monatliche und jährliche Preise in eine Summe pro Monat und Jahr um und schlüsselt deine Ausgaben nach Kategorie auf.', 'Zum Abo-Kostenrechner'],
    ['Deine Bank bleibt außen vor', 'Du gibst keine Bankdaten ein. Recurr arbeitet nur mit den Abos, die du einträgst, und sieht weder deinen Kontostand noch deine Umsätze.', 'Datenschutzerklärung lesen'],
  ],

  moreTitle: <>Sei jeder Verlängerung <span className="heading-accent">einen Schritt voraus.</span></>,
  moreText: 'Bei Recurr dreht sich alles um eine Frage: Was wird als Nächstes abgebucht? Alles andere hilft dir, sie zu beantworten.',
  moreFeatures: [
    ['Erinnerungen vor Verlängerungen', 'Lass dich einen Tag bis einen Monat vor jeder Abbuchung benachrichtigen, zur Uhrzeit deiner Wahl. Brauchst du mehr Zeit, verschiebst du die Erinnerung.', 'So funktionieren die Erinnerungen'],
    ['Testphasen im Griff', 'Trag eine Testphase mit Enddatum ein und Recurr erinnert dich vor der ersten Abbuchung. So wird daraus keine unerwartete Zahlung.', 'So behältst du Testphasen im Blick'],
    ['Budgets', 'Leg ein Monatsbudget für deine Abos fest und sieh, wie nah du dran bist. Mit Premium gibt es ein Budget für jede Kategorie.'],
    ['Jede Währung', 'Erfasse jedes Abo in der Währung, in der du bezahlst. Über 60 stehen zur Wahl. Deine Summen siehst du in deiner eigenen.'],
    ['Kosten teilen', 'Du teilst dir ein Familien- oder Gruppenabo? Teile es gleichmäßig oder nach Prozent auf. In deinen Summen zählt nur dein Anteil.'],
    ['Hilfe beim Kündigen', 'Du brauchst einen Dienst nicht mehr? Recurr bringt dich dorthin, wo du kündigst, auch zu den Abo-Seiten von Google Play und App Store.', 'So kündigst du Abos auf Android'],
    ['Wochenübersicht', 'Eine Benachrichtigung mit den Abbuchungen der Woche und ihrer Summe. Steht nichts an, kommt auch nichts.'],
    ['Import und Export', 'Hol deine Abos aus einer CSV-Datei. Premium exportiert als CSV oder Markdown und trägt Abbuchungen in deinen Kalender ein.'],
    ['App-Sperre', 'Öffne Recurr nur mit Fingerabdruck, Gesicht oder dem Code deines Geräts.'],
  ],

  pricingTitle: <>Ein Abo-Manager<br /><span className="heading-accent">ganz ohne Abo.</span></>,
  pricingText: 'Starte kostenlos. Wenn du mehr willst, zahlst du Premium einmal und behältst es.',
  free: { name: 'Gratis', price: '0 US-$', note: 'Alles, was du für den Anfang brauchst.', button: 'Bei Google Play laden' },
  freePlan: [
    'Alle deine Abos in einer Liste',
    'Verlängerungskalender',
    'Ausgaben pro Monat und Jahr',
    'Erinnerungen an Verlängerungen und Testphasen',
    'Ein Monatsbudget für alles',
    'Import aus einer CSV-Datei',
  ],
  premium: { badge: 'Für immer', price: '4,99 US-$', note: 'Einmal zahlen. Kein Abo, keine Verlängerung.', button: 'Recurr herunterladen', includes: 'Alles aus Gratis, dazu:' },
  premiumPlan: [
    'Unbegrenzt viele Abos',
    'Unbegrenzt viele Erinnerungen',
    'Ausführliche Berichte und Trends',
    'Ein Budget pro Kategorie',
    'Belege und Dateien zu jeder Abbuchung',
    'Export als CSV oder Markdown',
    'Abbuchungen im Google-, Apple- oder Outlook-Kalender',
  ],

  faqTitle: 'Häufige Fragen.',
  faq: [
    { q: 'Ist Recurr kostenlos?', a: 'Ja. Du kannst Recurr kostenlos herunterladen und nutzen. Premium ist ein einmaliger Kauf, kein Abo. Damit bekommst du unbegrenzt viele Abos und Erinnerungen, Budgets pro Kategorie, ausführliche Berichte, Belege, den Datenexport und den Kalender-Export.' },
    { q: 'Gibt es Recurr auf Deutsch?', a: 'Ja. Die App ist auf Deutsch verfügbar und richtet sich nach der Sprache deines Handys.' },
    { q: 'Greift Recurr auf mein Bankkonto zu?', a: 'Nein. Recurr fragt nie nach deinen Bankdaten. Du trägst deine Abos selbst ein, aus über 130 vorbereiteten Diensten oder als eigene Einträge, oder du importierst sie aus einer CSV-Datei.' },
    { q: 'Wie funktionieren die Abo-Erinnerungen?', a: 'Du legst für jedes Abo fest, wann du an die nächste Abbuchung erinnert wirst: ein, zwei oder drei Tage vorher, ein oder zwei Wochen vorher oder einen Monat vorher. Auch die Uhrzeit bestimmst du, und in der Liste der Erinnerungen kannst du jede verschieben.' },
    { q: 'Kann Recurr kostenlose Testphasen verfolgen?', a: 'Ja. Markiere ein Abo als kostenlose Testphase, gib Beginn und Dauer an, und Recurr erinnert dich vor der ersten Abbuchung. Nach dem Ende der Testphase zählt es als normales Abo.' },
    { q: 'Kann ich Abos in verschiedenen Währungen erfassen?', a: 'Ja. Jedes Abo behält seine eigene Währung, und deine Summen siehst du in der Währung, die du auswählst.' },
    { q: 'Kündigt Recurr Abos für mich?', a: 'Nein. Du kündigst direkt beim Anbieter. Recurr bringt dich an die richtige Stelle: zur Kündigungsseite vieler beliebter Dienste oder zu den Abo-Seiten von Google Play oder App Store, wenn du dort bezahlst.' },
    { q: 'Gibt es Recurr für das iPhone?', a: 'Recurr gibt es für Android bei Google Play. Eine Version für den App Store kommt bald.' },
    { q: 'Sind meine Daten geschützt?', a: 'Recurr gibt deine Daten nicht an Dritte weiter. Sie werden bei der Übertragung verschlüsselt. Deine Abos werden mit deinem Konto synchronisiert, damit du sie auch auf einem anderen Gerät nutzen kannst, und du kannst dein Konto und deine Daten jederzeit löschen. Außerdem kannst du die App mit Fingerabdruck, Gesicht oder Code sperren.' },
  ],
  moreReading: <>Du fängst gerade erst an, deine Abos zu ordnen? Lies, <PageLink href="/guides/how-to-track-subscriptions">wie du deine Abos im Blick behältst</PageLink>, rechne deine aktuellen Abos mit dem <PageLink href="/de/abo-kostenrechner">Abo-Kostenrechner</PageLink> zusammen oder sieh nach, <PageLink href="/guides/cancel-subscriptions-android">wie du Abos auf Android kündigst</PageLink>.</>,
};

const calculator: CalculatorText = {
  crumbs: [{ name: 'Startseite', path: '/de' }, { name: 'Abo-Kostenrechner', path: '/de/abo-kostenrechner' }],
  title: <>Abo-<span className="heading-accent">Kostenrechner.</span></>,
  intro: 'Trag ein, was du bezahlst und wie oft. Der Rechner bringt wöchentliche, monatliche und jährliche Abos auf einen Nenner, damit du siehst, was sie pro Monat, pro Jahr und pro Tag kosten.',
  note: 'Nutze immer nur eine Währung: Der Rechner rechnet Währungen nicht um. Die Beträge pro Monat und Tag sind Durchschnittswerte, nicht deine nächsten Abbuchungen. Cent-Beträge kannst du mit Komma oder Punkt eingeben. Was du eintippst, verlässt deinen Browser nicht.',
  cycles: { weekly: 'Wöchentlich', biweekly: 'Alle 2 Wochen', monthly: 'Monatlich', quarterly: 'Alle 3 Monate', semiannual: 'Alle 6 Monate', yearly: 'Jährlich' },
  examples: ['Videostreaming', 'Musik', 'Cloud-Speicher'],
  subscription: 'Abo', price: 'Preis', billed: 'Abrechnung', yearlyCost: 'Pro Jahr', yearlyInline: 'Pro Jahr: ',
  nameLabel: n => `Name von Abo ${n}`, priceLabel: n => `Preis von Abo ${n}`, cycleLabel: n => `Abrechnungszeitraum von Abo ${n}`,
  namePlaceholder: 'Name', add: 'Abo hinzufügen', remove: (name, n) => `${name || `Abo ${n}`} entfernen`,
  perMonth: 'Durchschnitt pro Monat', perYear: 'Summe pro Jahr', perDay: 'Durchschnitt pro Tag',
  body: <>
    <h2>So werden die Summen berechnet</h2>
    <p>Jeder Preis wird zuerst in Jahreskosten umgerechnet: Ein wöchentlicher Preis wird mit 52 multipliziert, alle zwei Wochen mit 26, monatlich mit 12, alle drei Monate mit 4 und alle sechs Monate mit 2. Die Jahreskosten werden addiert und dann für den Monatswert durch 12 und für den Tageswert durch 365 geteilt.</p>
    <p>Der Monatsdurchschnitt ist deshalb nicht das, was in einem bestimmten Monat abgebucht wird: Ein Jahresabo wird auf einmal abgebucht, auch wenn es hier auf zwölf Monate verteilt ist.</p>
    <p>Deshalb wirkt ein Wochenpreis auch oft günstiger, als er ist. Ein Abo für 36 € im Jahr entspricht 3 € im Monat, ein Abo für 3 € pro Woche dagegen 13 € im Monat.</p>

    <h2>Was du mit dem Ergebnis machen kannst</h2>
    <ul>
      <li><strong>Achte auf die Jahreskosten.</strong> Bei den teuersten Abos sparst du am meisten, wenn du kündigst oder den Tarif wechselst.</li>
      <li><strong>Such nach Überschneidungen.</strong> Zwei Videodienste, zwei Cloud-Speicher oder ein Musikabo, das schon in einem anderen Paket steckt, sind typische Stellen zum Sparen.</li>
      <li><strong>Vergleiche jährlich und monatlich.</strong> Wenn du einen Dienst sowieso ein Jahr lang behältst, ist das Jahresabo oft günstiger. Bist du unsicher, kommst du aus dem Monatsabo leichter wieder heraus.</li>
      <li><strong>Teile gemeinsame Abos auf.</strong> Wenn du dir ein Familienabo teilst, zähl nur deinen Anteil.</li>
    </ul>

    <h2>Halte die Summe aktuell</h2>
    <p>Preise ändern sich, und neue Abos kommen dazu. <PageLink href="/de">Recurr</PageLink> hält diese Summe für dich aktuell, in jeder Währung, und erinnert dich vor jeder Abbuchung, damit du rechtzeitig entscheiden kannst. Wenn du bei null anfängst, lies, <PageLink href="/guides/how-to-track-subscriptions">wie du deine Abos im Blick behältst</PageLink>.</p>
  </>,
};

export const de = { meta, home, calculator };
