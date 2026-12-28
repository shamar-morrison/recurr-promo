import { PageLink } from '../components';
import type { TranslatedMeta } from '../site';
import type { CalculatorText } from './calculator';
import type { HomeCopy } from './home';

const meta: TranslatedMeta = {
  home: {
    title: 'Gerenciador de assinaturas para Android | Recurr',
    socialTitle: 'Recurr: todas as suas assinaturas em um só lugar.',
    description: 'Controle suas assinaturas com o Recurr. Receba avisos antes de renovações e do fim dos testes grátis e veja quanto gasta, sem vincular conta bancária.',
  },
  calculator: {
    title: 'Calculadora de gastos com assinaturas: mês e ano | Recurr',
    description: 'Calculadora de assinaturas grátis. Some seus planos semanais, mensais e anuais e descubra quanto eles custam por mês, por ano e por dia.',
  },
  requiresJavaScript: 'Requer JavaScript',
};

const home: HomeCopy = {
  heroTitle: <>Gerenciador de assinaturas <em>para Android.</em></>,
  heroText: 'O Recurr avisa antes de cada renovação e da primeira cobrança dos testes grátis, e soma o que você gasta por mês e por ano. Controle seus pagamentos recorrentes sem vincular uma conta bancária.',
  heroNote: 'Grátis para baixar. O Premium é um pagamento único.',
  calendarAlt: 'Tela do calendário de renovações do Recurr',
  listAlt: 'Tela da lista de assinaturas do Recurr',

  showcaseTitle: <>Suas assinaturas,<br /><span className="heading-accent">bem claras.</span></>,
  showcaseAlt: name => `Tela do Recurr: ${name}`,
  showcase: [
    ['Assinaturas', 'Veja o total do mês e os serviços que fazem parte dele, tudo em uma lista.'],
    ['Calendário de renovações', 'Escolha um dia para ver quais pagamentos estão chegando e quanto somam.'],
    ['Análise de gastos', 'Compare seus gastos por categoria e veja quanto eles somam em um ano.'],
    ['Histórico de pagamentos', 'Abra uma assinatura para conferir os pagamentos anteriores, o gasto total e a próxima cobrança.'],
  ],

  noBankTitle: <>Controle suas assinaturas sem <span className="heading-accent">vincular uma conta bancária.</span></>,
  noBankText: 'Alguns apps leem suas transações para descobrir o que você paga. No Recurr, é você quem adiciona cada assinatura e decide o que ele fica sabendo.',
  noBankLink: [
    ['Adicione o que você paga', 'Escolha entre mais de 130 serviços prontos, crie os seus ou importe um arquivo CSV. Cada assinatura tem um preço, um ciclo de cobrança e a data do próximo pagamento.', 'Como encontrar e controlar suas assinaturas'],
    ['Veja quanto isso soma', 'O Recurr transforma preços semanais, mensais e anuais em um único total por mês e por ano, e detalha seus gastos por categoria.', 'Use a calculadora de gastos com assinaturas'],
    ['Seu banco fica de fora', 'Você não precisa informar a senha do banco. O Recurr usa só as assinaturas que você adiciona, então nunca vê seu saldo nem suas transações.', 'Leia a política de privacidade'],
  ],

  moreTitle: <>Antecipe-se a <span className="heading-accent">cada renovação.</span></>,
  moreText: 'O Recurr gira em torno de uma pergunta: o que vai ser cobrado em breve? Todo o resto ajuda você a responder.',
  moreFeatures: [
    ['Lembretes de renovação', 'Receba uma notificação de um dia a um mês antes de cada cobrança, no horário que escolher. Se precisar de mais tempo, é só adiar.', 'Como funcionam os lembretes'],
    ['Avisos de testes grátis', 'Adicione um teste com a data de término e o Recurr avisa antes da primeira cobrança, para ele não virar um pagamento inesperado.', 'Como controlar um teste grátis'],
    ['Orçamentos', 'Defina um orçamento mensal para suas assinaturas e veja quanto falta para o limite. O Premium inclui um orçamento por categoria.'],
    ['Qualquer moeda', 'Registre cada assinatura na moeda em que você paga, entre mais de 60 opções, e veja os totais na sua.'],
    ['Custos divididos', 'Divide um plano família ou de grupo? Separe em partes iguais ou por porcentagem: seus totais contam só a sua parte.'],
    ['Ajuda para cancelar', 'Não quer mais um serviço? O Recurr leva você até onde se cancela, incluindo as páginas de assinaturas do Google Play e da App Store.', 'Como cancelar assinaturas no Android'],
    ['Resumo semanal', 'Uma única notificação com as cobranças da semana e o total. Semanas sem cobranças são puladas.'],
    ['Importar e exportar', 'Traga suas assinaturas de um arquivo CSV. O Premium exporta para CSV ou Markdown e adiciona as cobranças ao seu calendário.'],
    ['Bloqueio do app', 'Exija sua impressão digital, seu rosto ou a senha do aparelho para abrir o Recurr.'],
  ],

  pricingTitle: <>Um gerenciador de assinaturas<br /><span className="heading-accent">sem assinatura.</span></>,
  pricingText: 'Comece grátis. Se quiser mais, o Premium é um pagamento único e é seu para sempre.',
  free: { name: 'Grátis', price: 'US$ 0', note: 'Tudo o que você precisa para começar.', button: 'Baixar no Google Play' },
  freePlan: [
    'Todas as suas assinaturas em uma lista',
    'Calendário de renovações',
    'Análise de gastos por mês e por ano',
    'Lembretes de renovações e testes grátis',
    'Um orçamento mensal geral',
    'Importação de um arquivo CSV',
  ],
  premium: { badge: 'Vitalício', price: 'US$ 4,99', note: 'Pague uma vez. Sem assinatura, sem renovações.', button: 'Baixar o Recurr', includes: 'Tudo do plano grátis e mais:' },
  premiumPlan: [
    'Assinaturas ilimitadas',
    'Lembretes ilimitados',
    'Relatórios detalhados e tendências',
    'Um orçamento por categoria',
    'Recibos e arquivos em cada cobrança',
    'Exportação para CSV ou Markdown',
    'Cobranças no calendário do Google, da Apple ou do Outlook',
  ],

  faqTitle: 'Perguntas frequentes.',
  faq: [
    { q: 'O Recurr é grátis?', a: 'Sim. Baixar e usar o Recurr é grátis. O Premium é um pagamento único, não uma assinatura, e libera assinaturas e lembretes ilimitados, orçamentos por categoria, relatórios detalhados, recibos, exportação de dados e exportação para o calendário.' },
    { q: 'O Recurr está disponível em português?', a: 'Sim. O app está disponível em português e segue o idioma do seu celular.' },
    { q: 'O Recurr se conecta à minha conta bancária?', a: 'Não. O Recurr nunca pede a senha do banco. Você mesmo adiciona as assinaturas, a partir de mais de 130 serviços prontos ou criando as suas, ou importa de um arquivo CSV.' },
    { q: 'Como funcionam os lembretes de assinaturas?', a: 'Em cada assinatura, você escolhe quando quer ser avisado da próxima cobrança: um, dois ou três dias antes, uma ou duas semanas antes, ou um mês antes. Você também escolhe o horário e pode adiar um lembrete na lista de lembretes.' },
    { q: 'O Recurr controla testes grátis?', a: 'Sim. Marque uma assinatura como teste grátis, informe quando começou e quanto dura, e o Recurr avisa antes da primeira cobrança. Quando o teste termina, ele passa a contar como uma assinatura normal.' },
    { q: 'Posso registrar assinaturas em moedas diferentes?', a: 'Sim. Cada assinatura mantém a própria moeda, e seus totais aparecem na moeda que você escolher.' },
    { q: 'O Recurr cancela assinaturas por mim?', a: 'Não. O cancelamento é feito com o próprio serviço. O Recurr leva você ao lugar certo: a página de cancelamento de muitos serviços populares, ou as páginas de assinaturas do Google Play ou da App Store quando a cobrança é feita por lá.' },
    { q: 'O Recurr está disponível para iPhone?', a: 'O Recurr está disponível para Android no Google Play. A versão para a App Store chega em breve.' },
    { q: 'Meus dados são privados?', a: 'O Recurr não compartilha seus dados com terceiros. Os dados são criptografados em trânsito, suas assinaturas são sincronizadas com sua conta para você usar em outro aparelho, e você pode excluir sua conta e seus dados quando quiser. Também dá para bloquear o app com impressão digital, rosto ou senha.' },
  ],
  moreReading: <>É a primeira vez que você controla suas assinaturas? Leia <PageLink href="/guides/how-to-track-subscriptions">como controlar suas assinaturas</PageLink>, some as que já tem com a <PageLink href="/pt/calculadora-de-assinaturas">calculadora de gastos com assinaturas</PageLink> ou veja <PageLink href="/guides/cancel-subscriptions-android">como cancelar assinaturas no Android</PageLink>.</>,
};

const calculator: CalculatorText = {
  crumbs: [{ name: 'Início', path: '/pt' }, { name: 'Calculadora de gastos com assinaturas', path: '/pt/calculadora-de-assinaturas' }],
  title: <>Calculadora de gastos <span className="heading-accent">com assinaturas.</span></>,
  intro: 'Adicione o que você paga e com que frequência. A calculadora coloca planos semanais, mensais e anuais na mesma escala, para você ver quanto suas assinaturas custam por mês, por ano e por dia.',
  note: 'Use uma moeda por vez: a calculadora não converte entre moedas. Os valores por mês e por dia são médias, não as próximas cobranças. Você pode digitar os centavos com vírgula ou ponto. Nada do que você digita sai do seu navegador.',
  cycles: { weekly: 'Toda semana', biweekly: 'A cada 2 semanas', monthly: 'Todo mês', quarterly: 'A cada 3 meses', semiannual: 'A cada 6 meses', yearly: 'Todo ano' },
  examples: ['Streaming de vídeo', 'Música', 'Armazenamento na nuvem'],
  subscription: 'Assinatura', price: 'Preço', billed: 'Cobrança', yearlyCost: 'Por ano', yearlyInline: 'Por ano: ',
  nameLabel: n => `Nome da assinatura ${n}`, priceLabel: n => `Preço da assinatura ${n}`, cycleLabel: n => `Frequência de cobrança da assinatura ${n}`,
  namePlaceholder: 'Nome', add: 'Adicionar uma assinatura', remove: (name, n) => `Remover ${name || `a assinatura ${n}`}`,
  perMonth: 'Média por mês', perYear: 'Total por ano', perDay: 'Média por dia',
  body: <>
    <h2>Como os totais são calculados</h2>
    <p>Primeiro, cada preço vira um custo anual: o semanal é multiplicado por 52, o de cada duas semanas por 26, o mensal por 12, o de cada três meses por 4 e o de cada seis meses por 2. Depois, os custos anuais são somados, e o resultado é dividido por 12 para chegar ao valor mensal e por 365 para o diário.</p>
    <p>Por isso, a média mensal não é o que será cobrado em um mês específico: um plano anual é cobrado de uma vez, mesmo que aqui apareça distribuído pelos doze meses.</p>
    <p>É também por isso que um preço semanal pode parecer mais barato do que é. Um plano de 36 reais por ano equivale a 3 reais por mês, mas um de 3 reais por semana equivale a 13 reais por mês.</p>

    <h2>O que fazer com o resultado</h2>
    <ul>
      <li><strong>Olhe o custo anual.</strong> É nas assinaturas mais caras que cancelar ou trocar de plano economiza mais.</li>
      <li><strong>Procure serviços repetidos.</strong> Dois serviços de vídeo, dois planos de armazenamento na nuvem ou um plano de música que já vem em outro pacote são oportunidades comuns de economia.</li>
      <li><strong>Compare o plano anual com o mensal.</strong> Se você vai manter um serviço o ano todo, o plano anual costuma sair mais barato. Se estiver em dúvida, o mensal é mais fácil de largar.</li>
      <li><strong>Divida os planos compartilhados.</strong> Se você divide um plano família, conte só a sua parte.</li>
    </ul>

    <h2>Mantenha o total em dia</h2>
    <p>Os preços mudam e novas assinaturas vão se acumulando. O <PageLink href="/pt">Recurr</PageLink> mantém esse total para você, em qualquer moeda, e avisa antes de cada cobrança para você decidir a tempo. Se está começando do zero, leia <PageLink href="/guides/how-to-track-subscriptions">como controlar suas assinaturas</PageLink>.</p>
  </>,
};

export const pt = { meta, home, calculator };
