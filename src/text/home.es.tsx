import { FiCalendar, FiLayers, FiPieChart, FiClock, FiBell, FiGift, FiTarget, FiGlobe, FiUsers, FiXCircle, FiMail, FiRepeat, FiLock, FiZap, FiBarChart2, FiPaperclip, FiDownload, FiUpload, FiShield } from 'react-icons/fi';
import { PageLink } from '../components';
import type { HomeText } from './home';

export const homeEs: HomeText = {
  heroTitle: <>Gestor de suscripciones <em>para Android.</em></>,
  heroText: 'Recurr te avisa antes de cada renovación y del primer cobro de tus pruebas gratis, y suma lo que gastas al mes y al año. Control de pagos recurrentes sin vincular una cuenta bancaria.',
  heroNote: 'Descarga gratuita. Premium es un pago único.',
  calendarAlt: 'Pantalla del calendario de renovaciones de Recurr',
  listAlt: 'Pantalla de la lista de suscripciones de Recurr',

  showcaseTitle: <>Tus suscripciones,<br /><span className="heading-accent">bien claras.</span></>,
  showcaseAlt: name => `Pantalla de Recurr: ${name}`,
  showcase: [
    { name: 'Suscripciones', text: 'Mira tu total mensual y los servicios que lo componen, todo en una lista.', image: 210, icon: FiLayers },
    { name: 'Calendario de renovaciones', text: 'Elige un día para ver qué pagos se acercan y cuánto suman.', image: 206, icon: FiCalendar },
    { name: 'Estadísticas de gasto', text: 'Compara tu gasto por categoría y descubre cuánto suma en un año.', image: 208, icon: FiPieChart },
    { name: 'Historial de pagos', text: 'Abre una suscripción para consultar los pagos anteriores, el gasto total y el próximo cobro.', image: 209, icon: FiClock },
  ],

  noBankTitle: <>Controla tus suscripciones sin <span className="heading-accent">vincular una cuenta bancaria.</span></>,
  noBankText: 'Algunas apps leen tus movimientos bancarios para averiguar qué pagas. En Recurr, tú agregas cada suscripción y decides qué información guardar.',
  noBankLink: [
    { icon: FiLayers, name: 'Agrega lo que pagas', text: 'Elige entre más de 130 servicios predefinidos, crea los tuyos o importa un archivo CSV. Cada suscripción lleva un precio, un ciclo de facturación y la fecha del próximo pago.', link: { href: '/guides/how-to-track-subscriptions', label: 'Cómo encontrar y controlar tus suscripciones' } },
    { icon: FiPieChart, name: 'Descubre cuánto suma', text: 'Recurr convierte los precios semanales, mensuales y anuales en un solo total al mes y al año, y desglosa tu gasto por categoría.', link: { href: '/es/calculadora-de-suscripciones', label: 'Prueba la calculadora de gastos en suscripciones' } },
    { icon: FiShield, name: 'Tu banco queda al margen', text: 'No tienes que dar tus claves del banco. Recurr funciona con las suscripciones que agregas, así que nunca ve tu saldo ni tus movimientos.', link: { href: '/privacy', label: 'Lee la política de privacidad' } },
  ],

  moreTitle: <>Adelántate a <span className="heading-accent">cada renovación.</span></>,
  moreText: 'Recurr gira en torno a una pregunta: ¿qué te van a cobrar pronto? Todo lo demás te ayuda a responderla.',
  moreFeatures: [
    { icon: FiBell, name: 'Recordatorios de renovación', text: 'Recibe una notificación entre un día y un mes antes de cada cobro, a la hora que elijas. Si necesitas más tiempo, puedes posponerla.', link: { href: '/bill-reminders', label: 'Cómo funcionan los recordatorios' } },
    { icon: FiGift, name: 'Avisos de pruebas gratis', text: 'Agrega una prueba con su fecha de fin y Recurr te avisa antes del primer cobro, para que no se convierta en un pago inesperado.', link: { href: '/free-trial-tracker', label: 'Cómo controlar una prueba gratis' } },
    { icon: FiTarget, name: 'Presupuestos', text: 'Define un presupuesto mensual para tus suscripciones y mira cuánto te queda. Premium agrega un presupuesto por categoría.' },
    { icon: FiGlobe, name: 'Cualquier moneda', text: 'Registra cada suscripción en la moneda en que la pagas, entre más de 60 opciones, y consulta tus totales en la tuya.' },
    { icon: FiUsers, name: 'Gastos compartidos', text: '¿Compartes un plan familiar o de grupo? Divídelo en partes iguales o por porcentaje: tus totales solo cuentan tu parte.' },
    { icon: FiXCircle, name: 'Ayuda para cancelar', text: '¿Ya no quieres un servicio? Recurr te lleva a donde se cancela, incluidas las páginas de suscripciones de Google Play y App Store.', link: { href: '/guides/cancel-subscriptions-android', label: 'Cómo cancelar suscripciones en Android' } },
    { icon: FiMail, name: 'Resumen semanal', text: 'Una sola notificación con los cobros de la semana y su total. Si no hay cobros, no te molesta.' },
    { icon: FiRepeat, name: 'Importar y exportar', text: 'Trae tus suscripciones desde un archivo CSV. Premium exporta a CSV o Markdown y agrega los cobros a tu calendario.' },
    { icon: FiLock, name: 'Bloqueo de la app', text: 'Pide tu huella, tu rostro o el código del dispositivo para abrir Recurr.' },
  ],

  pricingTitle: <>Un gestor de suscripciones<br /><span className="heading-accent">sin suscripción.</span></>,
  pricingText: 'Empieza gratis. Si quieres más, Premium es un pago único y es tuyo para siempre.',
  free: { name: 'Gratis', price: 'US$0', note: 'Todo lo que necesitas para empezar.', button: 'Descargar en Google Play' },
  freePlan: [
    { icon: FiLayers, text: 'Todas tus suscripciones en una lista' },
    { icon: FiCalendar, text: 'Calendario de renovaciones' },
    { icon: FiPieChart, text: 'Estadísticas de gasto mensual y anual' },
    { icon: FiBell, text: 'Recordatorios de renovaciones y pruebas gratis' },
    { icon: FiTarget, text: 'Un presupuesto mensual general' },
    { icon: FiUpload, text: 'Importación desde un archivo CSV' },
  ],
  premium: { badge: 'De por vida', price: 'US$4.99', note: 'Paga una sola vez. Sin suscripción ni renovaciones.', button: 'Descargar Recurr', includes: 'Todo lo del plan gratis y además:' },
  premiumPlan: [
    { icon: FiZap, text: 'Suscripciones ilimitadas' },
    { icon: FiBell, text: 'Recordatorios ilimitados' },
    { icon: FiBarChart2, text: 'Informes detallados y tendencias' },
    { icon: FiTarget, text: 'Un presupuesto por categoría' },
    { icon: FiPaperclip, text: 'Recibos y archivos en cada cobro' },
    { icon: FiDownload, text: 'Exportación a CSV o Markdown' },
    { icon: FiCalendar, text: 'Cobros en Google Calendar, Apple Calendar u Outlook' },
  ],

  faqTitle: 'Preguntas frecuentes.',
  faq: [
    { q: '¿Recurr es gratis?', a: 'Sí. Descargar y usar Recurr es gratis. Premium es un pago único, no una suscripción, y desbloquea suscripciones y recordatorios ilimitados, presupuestos por categoría, informes detallados, recibos, exportación de datos y exportación al calendario.' },
    { q: '¿Recurr se conecta a mi cuenta bancaria?', a: 'No. Recurr nunca te pide las claves del banco. Tú agregas las suscripciones, ya sea desde más de 130 servicios predefinidos o creando las tuyas, o las importas desde un archivo CSV.' },
    { q: '¿Cómo funcionan los recordatorios de suscripciones?', a: 'En cada suscripción eliges cuándo quieres que te avisemos del próximo cobro: uno, dos o tres días antes, una o dos semanas antes, o un mes antes. También eliges la hora, y puedes posponer un recordatorio desde la lista de recordatorios.' },
    { q: '¿Recurr puede controlar pruebas gratis?', a: 'Sí. Marca una suscripción como prueba gratis, indica cuándo empezó y cuánto dura, y Recurr te avisa antes del primer cobro. Cuando la prueba termina, pasa a contarse como una suscripción normal.' },
    { q: '¿Puedo registrar suscripciones en distintas monedas?', a: 'Sí. Cada suscripción conserva su propia moneda y tus totales se muestran en la moneda que elijas.' },
    { q: '¿Recurr cancela las suscripciones por mí?', a: 'No. La cancelación se hace con el propio servicio. Recurr te lleva al lugar correcto: la página de cancelación directa de muchos servicios populares, o las páginas de suscripciones de Google Play o App Store si te cobran por ahí.' },
    { q: '¿Recurr está disponible para iPhone?', a: 'Recurr está disponible para Android en Google Play. La versión para App Store llegará pronto.' },
    { q: '¿Mis datos son privados?', a: 'Recurr no comparte tus datos con terceros. Los datos se cifran en tránsito, tus suscripciones se sincronizan con tu cuenta para que puedas usarlas en otro dispositivo, y puedes eliminar tu cuenta y tus datos cuando quieras. También puedes bloquear la app con tu huella, tu rostro o un código.' },
  ],
  moreReading: <>¿Es la primera vez que llevas el control de tus suscripciones? Lee <PageLink href="/guides/how-to-track-subscriptions">cómo controlar tus suscripciones</PageLink>, suma las que ya tienes con la <PageLink href="/es/calculadora-de-suscripciones">calculadora de gastos en suscripciones</PageLink> o mira <PageLink href="/guides/cancel-subscriptions-android">cómo cancelar suscripciones en Android</PageLink>.</>,
};
