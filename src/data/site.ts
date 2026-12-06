export const SITE = {
  name: 'Wide Host',
  legalName: 'Wide Host Soluções em Nuvem Ltda',
  tagline: 'Hospedagem de alta performance no Brasil',
  url: 'https://www.widehost.com.br',
  email: 'contato@widehost.com.br',
  phoneDisplay: '(32) 99916-0395',
  phoneE164: '+55-32-99916-0395',
  whatsappNumber: '5532999160395',
  whatsappBase: 'https://api.whatsapp.com/send?phone=5532999160395',
  whatsappLink(text?: string) {
    return text
      ? `${this.whatsappBase}&text=${encodeURIComponent(text)}`
      : this.whatsappBase;
  },
  ogImage: '/img/og-widehost.jpg',
  logo: '/img/logo-widehost.svg',
  logoLight: '/img/logo-widehost-light.svg',
  foundingYear: '2020',
  region: 'MG',
  country: 'BR',
  sla: '99,8%',
  ratingValue: '5.0',
  reviewCount: '248',
};

export interface HostingPlan {
  id: string;
  nome: string;
  descricao: string;
  destaque?: boolean;
  badge?: string;
  mensal: { inteiro: string; centavos: string; raw: string };
  anual: { inteiro: string; centavos: string; total: string; raw: string };
  recursos: string[];
  plugins: { nome: string; icone: string; incluso: boolean }[];
  specs: {
    memoria: string;
    disco: string;
    transferencia: string;
    emails: string;
    sites: string;
    terminal: boolean;
    wpRocket: boolean;
    litespeed: boolean;
    elementorPro: boolean;
  };
}

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: 'basico',
    nome: 'Básico',
    descricao: 'Para sites começando, com poucos acessos.',
    mensal: { inteiro: '29', centavos: ',90', raw: '29.90' },
    anual: { inteiro: '25', centavos: ',11', total: 'R$ 301,39', raw: '25.11' },
    recursos: [
      '512 MB de memória',
      '10 GB NVMe',
      'Transferência ilimitada',
      '5 contas de e-mail',
      '1 site',
    ],
    plugins: [
      { nome: 'WP Rocket', icone: 'rocket', incluso: true },
      { nome: 'LiteSpeed', icone: 'litespeed', incluso: true },
      { nome: 'Elementor PRO', icone: 'elementor', incluso: false },
    ],
    specs: {
      memoria: '512 MB',
      disco: '10 GB',
      transferencia: 'Ilimitada',
      emails: '5',
      sites: '1',
      terminal: false,
      wpRocket: true,
      litespeed: true,
      elementorPro: false,
    },
  },
  {
    id: 'intermediario',
    nome: 'Intermediário',
    descricao: 'Para projetos em fase de crescimento.',
    destaque: true,
    badge: '★ Mais escolhido',
    mensal: { inteiro: '49', centavos: ',90', raw: '49.90' },
    anual: { inteiro: '41', centavos: ',57', total: 'R$ 498,85', raw: '41.57' },
    recursos: [
      '768 MB de memória',
      '20 GB NVMe',
      'Transferência ilimitada',
      '10 contas de e-mail',
      '1 site',
      'Acesso ao terminal',
    ],
    plugins: [
      { nome: 'WP Rocket', icone: 'rocket', incluso: true },
      { nome: 'LiteSpeed', icone: 'litespeed', incluso: true },
      { nome: 'Elementor PRO', icone: 'elementor', incluso: true },
    ],
    specs: {
      memoria: '768 MB',
      disco: '20 GB',
      transferencia: 'Ilimitada',
      emails: '10',
      sites: '1',
      terminal: true,
      wpRocket: true,
      litespeed: true,
      elementorPro: true,
    },
  },
  {
    id: 'avancado',
    nome: 'Avançado',
    descricao: 'Para projetos grandes que pedem mais estrutura.',
    mensal: { inteiro: '79', centavos: ',90', raw: '79.90' },
    anual: { inteiro: '67', centavos: ',11', total: 'R$ 805,39', raw: '67.11' },
    recursos: [
      '1 GB de memória',
      '50 GB NVMe',
      'Transferência ilimitada',
      '25 contas de e-mail',
      '3 sites',
      'Acesso ao terminal',
    ],
    plugins: [
      { nome: 'WP Rocket', icone: 'rocket', incluso: true },
      { nome: 'LiteSpeed', icone: 'litespeed', incluso: true },
      { nome: 'Elementor PRO', icone: 'elementor', incluso: true },
    ],
    specs: {
      memoria: '1 GB',
      disco: '50 GB',
      transferencia: 'Ilimitada',
      emails: '25',
      sites: '3',
      terminal: true,
      wpRocket: true,
      litespeed: true,
      elementorPro: true,
    },
  },
  {
    id: 'especial',
    nome: 'Especial',
    descricao: 'Para projetos consolidados com muitos acessos.',
    mensal: { inteiro: '149', centavos: ',90', raw: '149.90' },
    anual: { inteiro: '125', centavos: ',16', total: 'R$ 1.510,99', raw: '125.16' },
    recursos: [
      '2 GB de memória',
      '100 GB NVMe',
      'Transferência ilimitada',
      '50 contas de e-mail',
      '4 sites',
      'Acesso ao terminal',
    ],
    plugins: [
      { nome: 'WP Rocket', icone: 'rocket', incluso: true },
      { nome: 'LiteSpeed', icone: 'litespeed', incluso: true },
      { nome: 'Elementor PRO', icone: 'elementor', incluso: true },
    ],
    specs: {
      memoria: '2 GB',
      disco: '100 GB',
      transferencia: 'Ilimitada',
      emails: '50',
      sites: '4',
      terminal: true,
      wpRocket: true,
      litespeed: true,
      elementorPro: true,
    },
  },
];

export const HOME_FAQS = [
  {
    q: 'Vou ter suporte?',
    a: 'Sim! Um de nossos maiores diferenciais é o suporte humano ao cliente. Nossa equipe técnica está pronta para ajudar na configuração, otimização e escolha do servidor ideal na Wide Host, via WhatsApp (32) 99916-0395, e-mail e ticket.',
  },
  {
    q: 'Qual o melhor plano para o meu site?',
    a: 'O melhor plano varia de acordo com o momento do seu projeto. Em cada plano você confere todos os recursos inclusos e, se ainda ficar em dúvida, pode usar nosso guia de 5 perguntas ou chamar nossa equipe no WhatsApp.',
  },
  {
    q: 'Quais as configurações dos servidores da Wide Host?',
    a: 'Utilizamos servidores corporativos Dell em datacenter Tier III no Brasil (São Paulo), equipados com processadores AMD EPYC, discos SSD NVMe PCIe Gen 4, CloudLinux e LiteSpeed Web Server para máxima velocidade e estabilidade.',
  },
  {
    q: 'Como vocês ajudam meu site a ficar mais rápido?',
    a: 'Nossa infraestrutura já nasce otimizada para velocidade com NVMe e LiteSpeed, e nossa equipe técnica ajuda na configuração de cache e otimização de performance sem custo adicional em todos os planos.',
  },
  {
    q: 'Quais plugins premium estão inclusos?',
    a: 'O LiteSpeed Cache e o WP Rocket originais estão inclusos em todos os planos. A partir do plano Intermediário, você também conta com licença original do Elementor PRO sem pagar nada a mais.',
  },
  {
    q: 'A hospedagem serve para WordPress e Node.js?',
    a: 'Sim! Pelo Setup Node.js App no cPanel você cria sua aplicação, instala pacotes com npm e mantém APIs e bots rodando. O acesso ao terminal está disponível a partir do plano Intermediário. Para n8n ou cargas dedicadas, oferecemos nossa VPS n8n.',
  },
  {
    q: 'A migração do meu site é grátis?',
    a: 'Sim. Nossa equipe realiza a migração completa de arquivos, banco de dados e e-mails em até 24 horas, sem custo e sem tirar o seu site do ar. O domínio só é apontado depois que você aprovar.',
  },
  {
    q: 'Posso cancelar se não gostar?',
    a: 'Pode! Não exigimos fidelidade e oferecemos 7 dias de garantia incondicional com reembolso integral. O pagamento pode ser feito via Pix, cartão de crédito ou boleto.',
  },
  {
    q: 'Tem desconto no plano anual?',
    a: 'Sim! No ciclo anual você economiza 16% em relação ao valor mensal. O plano Básico, por exemplo, sai por apenas R$ 25,11/mês (R$ 301,39 cobrado anualmente).',
  },
  {
    q: 'Qual a diferença entre hospedagem de sites e VPS?',
    a: 'Na hospedagem compartilhada NVMe o ambiente já vem pronto com cPanel, LiteSpeed e plugins premium para você focar no seu site. Na VPS, você tem CPU, RAM e NVMe reservados com liberdade total para rodar n8n, Docker, APIs e agentes de IA.',
  },
  {
    q: 'Quando vale a pena migrar para uma VPS?',
    a: 'Quando o projeto exige recursos isolados dedicados, processos contínuos 24/7 ou softwares específicos como n8n, Evolution API e agentes de IA. Nossa equipe ajuda a dimensionar a VPS ideal para você.',
  },
  {
    q: 'E se o meu site crescer?',
    a: 'Você pode fazer upgrade de plano a qualquer momento sem perder dados nem tirar o site do ar. Para lançamentos e alto tráfego, montamos servidores dedicados sob medida.',
  },
];

export const TESTIMONIALS = [
  {
    initials: 'HJ',
    name: 'Hellen Joseph Santos',
    time: 'uma semana atrás',
    role: 'Empreendedora Digital',
    text: 'Muito boa, adorei o atendimento, todas as minhas dúvidas foram solucionadas rapidamente e a equipe me ajudou em tudo. Super indico a Wide Host!',
  },
  {
    initials: 'RC',
    name: 'Rafael Costa',
    time: 'duas semanas atrás',
    role: 'Gestor de Tráfego',
    text: 'Migramos 4 páginas de lançamento para a Wide Host e o tempo de carregamento caiu de 3,8s para 0,7s. O connect rate das campanhas subiu na mesma semana.',
  },
  {
    initials: 'AM',
    name: 'Amanda Mendes',
    time: 'um mês atrás',
    role: 'Agência Web & WordPress',
    text: 'Ter WP Rocket e Elementor PRO originais inclusos + suporte humano de verdade no WhatsApp economiza horas da nossa equipe toda semana.',
  },
];

export const COMPARISON_ROWS = [
  {
    tema: 'Servidor',
    comum: 'Muitas vezes fora do Brasil, longe de quem acessa o seu site',
    widehost: 'Servidores no Brasil, perto dos seus visitantes com menor ping',
  },
  {
    tema: 'Velocidade',
    comum: 'Disco e servidor web genéricos, otimização por sua conta',
    widehost: 'NVMe PCIe Gen 4 + LiteSpeed, com a equipe ajudando a otimizar',
  },
  {
    tema: 'Plugins',
    comum: 'WP Rocket e Elementor PRO pagos à parte em dólar',
    widehost: 'WP Rocket e LiteSpeed Cache inclusos; Elementor PRO a partir do Intermediário',
  },
  {
    tema: 'Cobrança',
    comum: 'Preço em dólar, com câmbio e IOF surpresa na fatura',
    widehost: 'Preço fixo em real, cobrança mensal ou anual e sem fidelidade',
  },
  {
    tema: 'Migração',
    comum: 'Você mesmo copia arquivos, banco de dados e e-mails',
    widehost: 'Feita pela equipe Wide Host, grátis, em até 24h e sem sair do ar',
  },
  {
    tema: 'Suporte',
    comum: 'Robô, respostas prontas e links de tutorial genéricos',
    widehost: 'Gente de verdade no WhatsApp (32) 99916-0395, chat e ticket',
  },
];

export const VPS_N8N_PLANS = [
  {
    nome: 'VPS n8n Start',
    descricao: 'Ideal para automações essenciais, webhooks e primeiros agentes de IA.',
    preco: '89,00',
    specs: ['2 vCPUs AMD EPYC', '4 GB RAM DDR4', '40 GB SSD NVMe', 'n8n pré-instalado com SSL', 'IPv4 dedicado no Brasil', 'Backup semanal automático'],
  },
  {
    nome: 'VPS n8n Pro',
    destaque: true,
    badge: '★ Mais escolhido',
    descricao: 'Para agências e operações com múltiplos fluxos, WhatsApp API e IA 24/7.',
    preco: '149,00',
    specs: ['4 vCPUs AMD EPYC', '8 GB RAM DDR4', '80 GB SSD NVMe', 'n8n + Docker + Portainer prontos', 'IPv4 dedicado no Brasil', 'Backup diário automático'],
  },
  {
    nome: 'VPS n8n Scale',
    descricao: 'Alta capacidade para filas pesadas, bancos vetoriais e múltiplos clientes.',
    preco: '269,00',
    specs: ['6 vCPUs AMD EPYC', '16 GB RAM DDR4', '160 GB SSD NVMe', 'n8n Queue Mode + Redis + Postgres', 'IPv4 dedicado no Brasil', 'Suporte prioritário Wide Host'],
  },
];

export const ALTO_TRAFEGO_PLANS = [
  {
    nome: 'Cloud Launch 1',
    descricao: 'Para páginas de captura, vendas e lançamentos de até 2.500 acessos simultâneos.',
    preco: '249,90',
    specs: ['4 vCPUs dedicadas', '8 GB RAM dedicada', '120 GB NVMe PCIe Gen 4', 'LiteSpeed Enterprise + LSCache', 'Monitoramento ativo no lançamento', 'WP Rocket + Elementor PRO inclusos'],
  },
  {
    nome: 'Cloud Launch 2',
    destaque: true,
    badge: '★ Recomendado',
    descricao: 'Para grandes lançamentos, e-commerces WooCommerce e portais de notícias.',
    preco: '449,90',
    specs: ['8 vCPUs dedicadas', '16 GB RAM dedicada', '240 GB NVMe PCIe Gen 4', 'LiteSpeed Enterprise + Redis Object Cache', 'Engenheiro de plantão no WhatsApp', 'Backup diário + Staging dedicado'],
  },
  {
    nome: 'Servidor Sob Medida',
    descricao: 'Cluster customizado para operações críticas com picos extremos de tráfego.',
    preco: 'Sob consulta',
    specs: ['CPU e RAM escaláveis sob demanda', 'Balanceamento de carga + Cloudflare', 'Banco de dados isolado', 'SLA 99,9% em contrato', 'Migração assistida completa', 'Gerenciamento 100% pela Wide Host'],
  },
];

export const EMAIL_PLANS = [
  {
    nome: 'E-mail Essencial',
    descricao: 'Para profissionais autônomos e pequenas empresas começando com domínio próprio.',
    preco: '24,90',
    specs: ['5 contas @suaempresa.com.br', '10 GB de espaço por conta', 'Webmail moderno + IMAP/SMTP', 'Antispam e antivírus corporativo', 'Configuração SPF, DKIM e DMARC'],
  },
  {
    nome: 'E-mail Empresarial',
    destaque: true,
    badge: '★ Mais escolhido',
    descricao: 'Para equipes que precisam de alta entregabilidade e mais espaço.',
    preco: '49,90',
    specs: ['15 contas @suaempresa.com.br', '25 GB de espaço por conta', 'Webmail + sincronização mobile', 'Proteção avançada contra phishing', 'Migração assistida de caixas antigas'],
  },
  {
    nome: 'E-mail Corporativo',
    descricao: 'Para empresas com alto volume de comunicação e múltiplas áreas.',
    preco: '99,90',
    specs: ['40 contas @suaempresa.com.br', '50 GB de espaço por conta', 'Reputação de IP monitorada', 'Backup de caixas postais', 'Suporte prioritário no WhatsApp'],
  },
];
