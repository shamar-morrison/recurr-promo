import { PageLink } from '../components';
import type { TranslatedMeta } from '../site';
import type { CalculatorText } from './calculator';
import type { HomeCopy } from './home';

const meta: TranslatedMeta = {
  home: {
    title: 'Gestione abbonamenti per Android | Recurr',
    socialTitle: 'Recurr: tutti i tuoi abbonamenti in un unico posto.',
    description: 'Tieni sotto controllo gli abbonamenti con Recurr: promemoria prima dei rinnovi e della fine delle prove gratuite, spese al mese e all’anno, senza conto bancario.',
  },
  calculator: {
    title: 'Calcolatore abbonamenti: spesa al mese e all’anno | Recurr',
    description: 'Calcolatore di abbonamenti gratuito. Somma i piani settimanali, mensili e annuali e scopri quanto ti costano al mese, all’anno e al giorno.',
  },
  requiresJavaScript: 'Richiede JavaScript',
};

const home: HomeCopy = {
  heroTitle: <>Gestione abbonamenti <em>per Android.</em></>,
  heroText: 'Recurr ti avvisa prima di ogni rinnovo e del primo addebito dopo una prova gratuita, e somma quanto spendi al mese e all’anno. Non devi collegare nessun conto bancario.',
  heroNote: 'Download gratuito. Premium è un acquisto una tantum.',
  calendarAlt: 'Schermata del calendario dei rinnovi di Recurr',
  listAlt: 'Schermata dell’elenco degli abbonamenti di Recurr',

  showcaseTitle: <>I tuoi abbonamenti,<br /><span className="heading-accent">ben chiari.</span></>,
  showcaseAlt: name => `Schermata di Recurr: ${name}`,
  showcase: [
    ['Abbonamenti', 'Guarda il totale mensile e i servizi che lo compongono, tutto in un unico elenco.'],
    ['Calendario dei rinnovi', 'Scegli un giorno per vedere quali pagamenti sono in arrivo e a quanto ammontano.'],
    ['Analisi delle spese', 'Confronta le spese per categoria e scopri quanto fanno in un anno.'],
    ['Cronologia dei pagamenti', 'Apri un abbonamento per controllare i pagamenti passati, la spesa totale e il prossimo addebito.'],
  ],

  noBankTitle: <>Tieni traccia degli abbonamenti senza <span className="heading-accent">collegare un conto bancario.</span></>,
  noBankText: 'Alcune app leggono i tuoi movimenti per capire che cosa paghi. Con Recurr aggiungi tu ogni abbonamento e decidi che cosa deve sapere.',
  noBankLink: [
    ['Aggiungi quello che paghi', 'Scegli tra più di 130 servizi già pronti, crea i tuoi o importa un file CSV. Ogni abbonamento ha un prezzo, un ciclo di fatturazione e la data del prossimo pagamento.', 'Come trovare e tenere traccia degli abbonamenti'],
    ['Scopri quanto spendi', 'Recurr trasforma i prezzi settimanali, mensili e annuali in un unico totale al mese e all’anno, e suddivide le spese per categoria.', 'Prova il calcolatore di abbonamenti'],
    ['La tua banca resta fuori', 'Non devi inserire le credenziali della banca. Recurr usa solo gli abbonamenti che aggiungi, quindi non vede mai il tuo saldo né i tuoi movimenti.', 'Leggi l’informativa sulla privacy'],
  ],

  moreTitle: <>Gioca d’anticipo su <span className="heading-accent">ogni rinnovo.</span></>,
  moreText: 'Recurr ruota intorno a una domanda: che cosa sta per essere addebitato? Tutto il resto ti aiuta a rispondere.',
  moreFeatures: [
    ['Promemoria dei rinnovi', 'Ricevi una notifica da un giorno a un mese prima di ogni addebito, all’ora che preferisci. Se ti serve più tempo, puoi posticiparla.', 'Come funzionano i promemoria'],
    ['Avvisi per le prove gratuite', 'Aggiungi una prova con la data di fine e Recurr ti avvisa prima del primo addebito, così non diventa un pagamento a sorpresa.', 'Come tenere traccia di una prova gratuita'],
    ['Budget', 'Imposta un budget mensile per gli abbonamenti e controlla quanto ti resta. Premium aggiunge un budget per ogni categoria.'],
    ['Qualsiasi valuta', 'Registra ogni abbonamento nella valuta in cui lo paghi, tra più di 60, e guarda i totali nella tua.'],
    ['Spese condivise', 'Condividi un piano famiglia o di gruppo? Dividilo in parti uguali o in percentuale: nei totali conta solo la tua quota.'],
    ['Aiuto per disdire', 'Un servizio non ti serve più? Recurr ti porta dove si disdice, comprese le pagine degli abbonamenti di Google Play e App Store.', 'Come disdire gli abbonamenti su Android'],
    ['Riepilogo settimanale', 'Una sola notifica con gli addebiti della settimana e il totale. Se non c’è nulla in scadenza, non la ricevi.'],
    ['Importa ed esporta', 'Importa gli abbonamenti da un file CSV. Premium esporta in CSV o Markdown e aggiunge gli addebiti al calendario.'],
    ['Blocco dell’app', 'Richiedi l’impronta, il volto o il codice del dispositivo per aprire Recurr.'],
  ],

  pricingTitle: <>Gestisci gli abbonamenti<br /><span className="heading-accent">senza un abbonamento.</span></>,
  pricingText: 'Inizia gratis. Se vuoi di più, Premium si paga una volta sola e resta tuo.',
  free: { name: 'Gratis', price: '0 USD', note: 'Tutto quello che serve per iniziare.', button: 'Scarica da Google Play' },
  freePlan: [
    'Tutti i tuoi abbonamenti in un elenco',
    'Calendario dei rinnovi',
    'Analisi delle spese al mese e all’anno',
    'Promemoria di rinnovi e prove gratuite',
    'Un budget mensile complessivo',
    'Importazione da un file CSV',
  ],
  premium: { badge: 'Per sempre', price: '4,99 USD', note: 'Paghi una volta. Niente abbonamento, niente rinnovi.', button: 'Scarica Recurr', includes: 'Tutto quello che è gratis, più:' },
  premiumPlan: [
    'Abbonamenti illimitati',
    'Promemoria illimitati',
    'Report dettagliati e tendenze',
    'Un budget per ogni categoria',
    'Ricevute e file per ogni addebito',
    'Esportazione in CSV o Markdown',
    'Addebiti nel calendario di Google, Apple o Outlook',
  ],

  faqTitle: 'Domande frequenti.',
  faq: [
    { q: 'Recurr è gratis?', a: 'Sì. Scaricare e usare Recurr è gratis. Premium è un acquisto una tantum, non un abbonamento, e sblocca abbonamenti e promemoria illimitati, budget per categoria, report dettagliati, ricevute, esportazione dei dati ed esportazione nel calendario.' },
    { q: 'Recurr è disponibile in italiano?', a: 'Sì. L’app è disponibile in italiano e segue la lingua del telefono.' },
    { q: 'Recurr si collega al mio conto bancario?', a: 'No. Recurr non chiede mai le credenziali della banca. Aggiungi tu gli abbonamenti, scegliendo tra più di 130 servizi già pronti o creando i tuoi, oppure li importi da un file CSV.' },
    { q: 'Come funzionano i promemoria degli abbonamenti?', a: 'Per ogni abbonamento scegli quando essere avvisato del prossimo addebito: uno, due o tre giorni prima, una o due settimane prima, oppure un mese prima. Scegli anche l’ora, e puoi posticipare un promemoria dall’elenco dei promemoria.' },
    { q: 'Recurr può tenere traccia delle prove gratuite?', a: 'Sì. Segna un abbonamento come prova gratuita, indica quando è iniziata e quanto dura, e Recurr ti avvisa prima del primo addebito. Quando la prova finisce, viene considerata un normale abbonamento.' },
    { q: 'Posso registrare abbonamenti in valute diverse?', a: 'Sì. Ogni abbonamento mantiene la propria valuta e i totali sono mostrati nella valuta che scegli.' },
    { q: 'Recurr disdice gli abbonamenti al posto mio?', a: 'No. La disdetta si fa con il servizio stesso. Recurr ti porta nel posto giusto: la pagina di disdetta di molti servizi popolari, oppure le pagine degli abbonamenti di Google Play o App Store se paghi da lì.' },
    { q: 'Recurr è disponibile per iPhone?', a: 'Recurr è disponibile per Android su Google Play. La versione per App Store arriverà presto.' },
    { q: 'I miei dati sono privati?', a: 'Recurr non condivide i tuoi dati con terze parti. I dati sono crittografati durante il trasferimento, gli abbonamenti si sincronizzano con il tuo account così puoi usarli su un altro dispositivo, e puoi eliminare l’account e i dati quando vuoi. Puoi anche bloccare l’app con l’impronta, il volto o un codice.' },
  ],
  moreReading: <>È la prima volta che tieni traccia degli abbonamenti? Leggi <PageLink href="/guides/how-to-track-subscriptions">come tenere traccia degli abbonamenti</PageLink>, somma quelli che hai già con il <PageLink href="/it/calcolatore-abbonamenti">calcolatore di abbonamenti</PageLink> o scopri <PageLink href="/guides/cancel-subscriptions-android">come disdire gli abbonamenti su Android</PageLink>.</>,
};

const calculator: CalculatorText = {
  crumbs: [{ name: 'Home', path: '/it' }, { name: 'Calcolatore di abbonamenti', path: '/it/calcolatore-abbonamenti' }],
  title: <>Calcolatore <span className="heading-accent">di abbonamenti.</span></>,
  intro: 'Aggiungi quello che paghi e ogni quanto. Il calcolatore porta i piani settimanali, mensili e annuali sulla stessa scala, così vedi quanto ti costano gli abbonamenti al mese, all’anno e al giorno.',
  note: 'Usa una sola valuta alla volta: il calcolatore non converte tra valute. Gli importi al mese e al giorno sono medie, non i prossimi addebiti. Puoi scrivere i centesimi con la virgola o con il punto. Quello che scrivi non lascia il tuo browser.',
  cycles: { weekly: 'Ogni settimana', biweekly: 'Ogni 2 settimane', monthly: 'Ogni mese', quarterly: 'Ogni 3 mesi', semiannual: 'Ogni 6 mesi', yearly: 'Ogni anno' },
  examples: ['Streaming video', 'Musica', 'Spazio cloud'],
  subscription: 'Abbonamento', price: 'Prezzo', billed: 'Addebito', yearlyCost: 'All’anno', yearlyInline: 'All’anno: ',
  nameLabel: n => `Nome dell’abbonamento ${n}`, priceLabel: n => `Prezzo dell’abbonamento ${n}`, cycleLabel: n => `Frequenza di addebito dell’abbonamento ${n}`,
  namePlaceholder: 'Nome', add: 'Aggiungi un abbonamento', remove: (name, n) => `Rimuovi ${name || `l’abbonamento ${n}`}`,
  perMonth: 'Media al mese', perYear: 'Totale all’anno', perDay: 'Media al giorno',
  body: <>
    <h2>Come si calcolano i totali</h2>
    <p>Per prima cosa ogni prezzo diventa un costo annuale: quello settimanale si moltiplica per 52, quello ogni due settimane per 26, quello mensile per 12, quello ogni tre mesi per 4 e quello ogni sei mesi per 2. Poi i costi annuali si sommano e il risultato si divide per 12 per ottenere l’importo mensile e per 365 per quello giornaliero.</p>
    <p>Per questo la media mensile non corrisponde a quello che ti verrà addebitato in un mese preciso: un piano annuale si paga tutto in una volta, anche se qui è distribuito su dodici mesi.</p>
    <p>Sempre per questo un prezzo settimanale può sembrare più basso di quello che è. Un piano da 36 € all’anno equivale a 3 € al mese, mentre uno da 3 € a settimana equivale a 13 € al mese.</p>

    <h2>Che cosa fare con il risultato</h2>
    <ul>
      <li><strong>Guarda il costo annuale.</strong> È sugli abbonamenti più cari che disdire o cambiare piano fa risparmiare di più.</li>
      <li><strong>Cerca i doppioni.</strong> Due servizi video, due spazi cloud o un piano musicale già incluso in un altro pacchetto sono occasioni comuni di risparmio.</li>
      <li><strong>Confronta il piano annuale con quello mensile.</strong> Se terrai un servizio per tutto l’anno, il piano annuale spesso costa meno. Se hai dubbi, quello mensile è più facile da lasciare.</li>
      <li><strong>Dividi i piani condivisi.</strong> Se condividi un piano famiglia, conta solo la tua quota.</li>
    </ul>

    <h2>Tieni aggiornato il totale</h2>
    <p>I prezzi cambiano e i nuovi abbonamenti si accumulano. <PageLink href="/it">Recurr</PageLink> tiene aggiornato questo totale per te, in qualsiasi valuta, e ti avvisa prima di ogni addebito così puoi decidere in tempo. Se parti da zero, leggi <PageLink href="/guides/how-to-track-subscriptions">come tenere traccia degli abbonamenti</PageLink>.</p>
  </>,
};

export const it = { meta, home, calculator };
