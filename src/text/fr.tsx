import { PageLink } from '../components';
import type { TranslatedMeta } from '../site';
import type { CalculatorText } from './calculator';
import type { HomeCopy } from './home';

const meta: TranslatedMeta = {
  home: {
    title: 'Gestionnaire d’abonnements pour Android | Recurr',
    socialTitle: 'Recurr : tous vos abonnements au même endroit.',
    description: 'Suivez vos abonnements avec Recurr : un rappel avant chaque renouvellement ou fin d’essai gratuit et le total de vos dépenses, sans compte bancaire associé.',
  },
  calculator: {
    title: 'Calculateur d’abonnements : coût par mois et par an | Recurr',
    description: 'Calculateur d’abonnements gratuit. Additionnez vos formules hebdomadaires, mensuelles et annuelles et voyez leur coût par mois, par an et par jour.',
  },
  requiresJavaScript: 'Nécessite JavaScript',
};

const home: HomeCopy = {
  heroTitle: <>Gestionnaire d’abonnements <em>pour Android.</em></>,
  heroText: 'Recurr vous prévient avant chaque renouvellement et avant le premier prélèvement de vos essais gratuits, et additionne vos dépenses par mois et par an. Aucun compte bancaire à associer.',
  heroNote: 'Téléchargement gratuit. Premium est un achat unique.',
  calendarAlt: 'Écran du calendrier des renouvellements de Recurr',
  listAlt: 'Écran de la liste des abonnements de Recurr',

  showcaseTitle: <>Vos abonnements,<br /><span className="heading-accent">en toute clarté.</span></>,
  showcaseAlt: name => `Écran de Recurr : ${name}`,
  showcase: [
    ['Abonnements', 'Consultez votre total mensuel et les services qui le composent, le tout dans une seule liste.'],
    ['Calendrier des renouvellements', 'Choisissez un jour pour voir les paiements à venir et leur montant total.'],
    ['Analyse des dépenses', 'Comparez vos dépenses par catégorie et voyez ce qu’elles représentent sur un an.'],
    ['Historique des paiements', 'Ouvrez un abonnement pour consulter les paiements passés, le total dépensé et le prochain prélèvement.'],
  ],

  noBankTitle: <>Suivez vos abonnements sans <span className="heading-accent">associer de compte bancaire.</span></>,
  noBankText: 'Certaines applis lisent vos transactions pour trouver ce que vous payez. Avec Recurr, vous ajoutez vous-même chaque abonnement et décidez de ce que l’appli sait.',
  noBankLink: [
    ['Ajoutez ce que vous payez', 'Choisissez parmi plus de 130 services prédéfinis, créez les vôtres ou importez un fichier CSV. Chaque abonnement a un prix, un cycle de facturation et une date de prochain paiement.', 'Comment retrouver et suivre vos abonnements'],
    ['Voyez ce que cela représente', 'Recurr convertit les prix hebdomadaires, mensuels et annuels en un seul total par mois et par an, et répartit vos dépenses par catégorie.', 'Essayer le calculateur d’abonnements'],
    ['Votre banque reste en dehors', 'Aucun identifiant bancaire à saisir. Recurr se base sur les abonnements que vous ajoutez : l’appli ne voit jamais votre solde ni vos transactions.', 'Lire la politique de confidentialité'],
  ],

  moreTitle: <>Anticipez <span className="heading-accent">chaque renouvellement.</span></>,
  moreText: 'Recurr répond à une question : qu’est-ce qui va bientôt être prélevé ? Tout le reste vous aide à y voir clair.',
  moreFeatures: [
    ['Rappels de renouvellement', 'Recevez une notification d’un jour à un mois avant chaque prélèvement, à l’heure de votre choix. Reportez-la s’il vous faut plus de temps.', 'Comment fonctionnent les rappels'],
    ['Alertes d’essai gratuit', 'Ajoutez un essai avec sa date de fin et Recurr vous prévient avant le premier prélèvement, pour éviter les paiements surprises.', 'Comment suivre un essai gratuit'],
    ['Budgets', 'Fixez un budget mensuel pour vos abonnements et voyez où vous en êtes. Premium ajoute un budget par catégorie.'],
    ['Toutes les devises', 'Suivez chaque abonnement dans la devise où vous le payez, parmi plus de 60, et consultez vos totaux dans la vôtre.'],
    ['Partage des coûts', 'Vous partagez une formule famille ou de groupe ? Divisez-la à parts égales ou en pourcentage : seule votre part compte dans vos totaux.'],
    ['Aide à la résiliation', 'Un service ne vous sert plus ? Recurr vous mène à l’endroit où le résilier, y compris les pages d’abonnements de Google Play et de l’App Store.', 'Comment résilier un abonnement sur Android'],
    ['Résumé hebdomadaire', 'Une seule notification avec les prélèvements de la semaine et leur total. Rien à payer ? Pas de notification.'],
    ['Import et export', 'Importez vos abonnements depuis un fichier CSV. Premium exporte en CSV ou en Markdown et ajoute les prélèvements à votre calendrier.'],
    ['Verrouillage de l’appli', 'Exigez votre empreinte, votre visage ou le code de l’appareil pour ouvrir Recurr.'],
  ],

  pricingTitle: <>Un gestionnaire d’abonnements<br /><span className="heading-accent">sans abonnement.</span></>,
  pricingText: 'Commencez gratuitement. Pour aller plus loin, Premium se paie une seule fois et reste à vous.',
  free: { name: 'Gratuit', price: '0 $US', note: 'Tout ce qu’il faut pour commencer.', button: 'Télécharger sur Google Play' },
  freePlan: [
    'Tous vos abonnements dans une seule liste',
    'Calendrier des renouvellements',
    'Analyse des dépenses par mois et par an',
    'Rappels de renouvellement et de fin d’essai',
    'Un budget mensuel global',
    'Import depuis un fichier CSV',
  ],
  premium: { badge: 'À vie', price: '4,99 $US', note: 'Payez une fois. Ni abonnement, ni renouvellement.', button: 'Télécharger Recurr', includes: 'Tout ce qui est gratuit, plus :' },
  premiumPlan: [
    'Abonnements illimités',
    'Rappels illimités',
    'Rapports détaillés et tendances',
    'Un budget par catégorie',
    'Reçus et fichiers pour chaque prélèvement',
    'Export en CSV ou en Markdown',
    'Prélèvements dans le calendrier Google, Apple ou Outlook',
  ],

  faqTitle: 'Questions fréquentes.',
  faq: [
    { q: 'Recurr est-il gratuit ?', a: 'Oui. Recurr est gratuit à télécharger et à utiliser. Premium est un achat unique, pas un abonnement. Il débloque les abonnements et les rappels illimités, les budgets par catégorie, les rapports détaillés, les reçus, l’export des données et l’export vers le calendrier.' },
    { q: 'Recurr est-il disponible en français ?', a: 'Oui. L’appli est disponible en français et suit la langue de votre téléphone.' },
    { q: 'Recurr se connecte-t-il à mon compte bancaire ?', a: 'Non. Recurr ne demande jamais vos identifiants bancaires. Vous ajoutez vous-même vos abonnements, à partir de plus de 130 services prédéfinis ou en créant les vôtres, ou vous les importez depuis un fichier CSV.' },
    { q: 'Comment fonctionnent les rappels d’abonnement ?', a: 'Pour chaque abonnement, choisissez quand être prévenu du prochain prélèvement : un, deux ou trois jours avant, une ou deux semaines avant, ou un mois avant. Vous choisissez aussi l’heure, et vous pouvez reporter un rappel depuis la liste des rappels.' },
    { q: 'Recurr peut-il suivre les essais gratuits ?', a: 'Oui. Marquez un abonnement comme essai gratuit, indiquez sa date de début et sa durée, et Recurr vous prévient avant le premier prélèvement. Une fois l’essai terminé, il est suivi comme un abonnement normal.' },
    { q: 'Puis-je suivre des abonnements dans différentes devises ?', a: 'Oui. Chaque abonnement garde sa propre devise, et vos totaux s’affichent dans celle que vous choisissez.' },
    { q: 'Recurr résilie-t-il les abonnements à ma place ?', a: 'Non. La résiliation se fait auprès du service. Recurr vous mène au bon endroit : la page de résiliation de nombreux services populaires, ou les pages d’abonnements de Google Play ou de l’App Store si vous êtes facturé par leur intermédiaire.' },
    { q: 'Recurr est-il disponible sur iPhone ?', a: 'Recurr est disponible sur Android via Google Play. Une version pour l’App Store arrive bientôt.' },
    { q: 'Mes données restent-elles privées ?', a: 'Recurr ne partage pas vos données avec des tiers. Elles sont chiffrées pendant leur transfert, vos abonnements se synchronisent avec votre compte pour être utilisables sur un autre appareil, et vous pouvez supprimer votre compte et vos données à tout moment. Vous pouvez aussi verrouiller l’appli avec votre empreinte, votre visage ou un code.' },
  ],
  moreReading: <>Vous débutez dans le suivi de vos abonnements ? Lisez <PageLink href="/guides/how-to-track-subscriptions">comment suivre vos abonnements</PageLink>, additionnez ceux que vous avez avec le <PageLink href="/fr/calculateur-d-abonnements">calculateur d’abonnements</PageLink> ou voyez <PageLink href="/guides/cancel-subscriptions-android">comment résilier un abonnement sur Android</PageLink>.</>,
};

const calculator: CalculatorText = {
  crumbs: [{ name: 'Accueil', path: '/fr' }, { name: 'Calculateur d’abonnements', path: '/fr/calculateur-d-abonnements' }],
  title: <>Calculateur <span className="heading-accent">d’abonnements.</span></>,
  intro: 'Ajoutez ce que vous payez et à quelle fréquence. Le calculateur ramène les formules hebdomadaires, mensuelles et annuelles à la même échelle, pour vous montrer ce que coûtent vos abonnements par mois, par an et par jour.',
  note: 'Utilisez une seule devise à la fois : le calculateur ne fait pas de conversion. Les montants par mois et par jour sont des moyennes, pas vos prochains prélèvements. Vous pouvez saisir les centimes avec une virgule ou un point. Rien de ce que vous saisissez ne quitte votre navigateur.',
  cycles: { weekly: 'Chaque semaine', biweekly: 'Toutes les 2 semaines', monthly: 'Chaque mois', quarterly: 'Tous les 3 mois', semiannual: 'Tous les 6 mois', yearly: 'Chaque année' },
  examples: ['Streaming vidéo', 'Musique', 'Stockage en ligne'],
  subscription: 'Abonnement', price: 'Prix', billed: 'Facturation', yearlyCost: 'Par an', yearlyInline: 'Par an : ',
  nameLabel: n => `Nom de l’abonnement ${n}`, priceLabel: n => `Prix de l’abonnement ${n}`, cycleLabel: n => `Fréquence de facturation de l’abonnement ${n}`,
  namePlaceholder: 'Nom', add: 'Ajouter un abonnement', remove: (name, n) => `Supprimer ${name || `l’abonnement ${n}`}`,
  perMonth: 'Moyenne par mois', perYear: 'Total par an', perDay: 'Moyenne par jour',
  body: <>
    <h2>Comment les totaux sont calculés</h2>
    <p>Chaque prix est d’abord converti en coût annuel : un prix hebdomadaire est multiplié par 52, toutes les deux semaines par 26, mensuel par 12, tous les trois mois par 4 et tous les six mois par 2. Les coûts annuels sont ensuite additionnés, puis divisés par 12 pour obtenir le montant mensuel et par 365 pour le montant quotidien.</p>
    <p>La moyenne mensuelle ne correspond donc pas à ce qui sera prélevé un mois donné : une formule annuelle est prélevée en une seule fois, même si elle est ici répartie sur douze mois.</p>
    <p>C’est aussi pourquoi un prix hebdomadaire peut sembler plus bas qu’il ne l’est. Une formule à 36 € par an revient à 3 € par mois, mais une formule à 3 € par semaine revient à 13 € par mois.</p>

    <h2>Que faire du résultat</h2>
    <ul>
      <li><strong>Regardez le coût annuel.</strong> C’est sur les abonnements les plus chers qu’une résiliation ou un changement de formule rapporte le plus.</li>
      <li><strong>Repérez les doublons.</strong> Deux services de vidéo, deux espaces de stockage en ligne ou une offre musicale déjà incluse ailleurs sont des pistes d’économies fréquentes.</li>
      <li><strong>Comparez l’annuel et le mensuel.</strong> Si vous comptez garder un service toute l’année, la formule annuelle est souvent moins chère. Dans le doute, la formule mensuelle est plus facile à quitter.</li>
      <li><strong>Divisez les formules partagées.</strong> Si vous partagez une formule famille, ne comptez que votre part.</li>
    </ul>

    <h2>Gardez un total à jour</h2>
    <p>Les prix changent et les nouveaux abonnements s’accumulent. <PageLink href="/fr">Recurr</PageLink> tient ce total à jour pour vous, dans toutes les devises, et vous prévient avant chaque prélèvement pour que vous puissiez décider à temps. Si vous partez de zéro, lisez <PageLink href="/guides/how-to-track-subscriptions">comment suivre vos abonnements</PageLink>.</p>
  </>,
};

export const fr = { meta, home, calculator };
