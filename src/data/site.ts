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

export const SERVER_SPECS = {
  cpu: '16 x vCores',
  datacenter: 'São Paulo (Ascenty SP3 / SP4 / Matrix)',
  panel: 'DirectAdmin',
  os: 'AlmaLinux 8 ou AlmaLinux 9',
  disk: '300 GB SSD',
  ram: '16 GB RAM',
  link: '150 Mbps',
  managed: 'Sim (100% gerenciado)',
  php: 'PHP 7.* e 8.*',
  webServer: 'Apache',
  database: 'MySQL',
  backup: 'Diário',
};

export interface StoragePlan {
  id: string;
  nome: string;
  gb: number;
  desconto: number;
  precoInteiro: string;
  precoCentavos: string;
  precoFormatado: string;
  precoRaw: string;
  descricao: string;
  destaque?: boolean;
  badge?: string;
  featured?: boolean;
  emails: string;
  sites: string;
}

export const ALL_STORAGE_PLANS: StoragePlan[] = [
  {
    id: '5gb',
    nome: '5 GB',
    gb: 5,
    desconto: 0,
    precoInteiro: '14',
    precoCentavos: ',95',
    precoFormatado: '14,95',
    precoRaw: '14.95',
    descricao: 'Ideal para landing pages, portfólios e sites institucionais leves.',
    featured: true,
    emails: 'Até 5 contas',
    sites: '1 site',
  },
  {
    id: '10gb',
    nome: '10 GB',
    gb: 10,
    desconto: 0,
    precoInteiro: '29',
    precoCentavos: ',90',
    precoFormatado: '29,90',
    precoRaw: '29.90',
    descricao: 'Perfeito para sites WordPress, blogs e empresas em início de operação.',
    featured: true,
    emails: 'Até 10 contas',
    sites: 'Até 2 sites',
  },
  {
    id: '15gb',
    nome: '15 GB',
    gb: 15,
    desconto: 0,
    precoInteiro: '44',
    precoCentavos: ',85',
    precoFormatado: '44,85',
    precoRaw: '44.85',
    descricao: 'Espaço extra para sites com mais imagens, catálogos e e-mails.',
    emails: 'Até 15 contas',
    sites: 'Até 3 sites',
  },
  {
    id: '20gb',
    nome: '20 GB',
    gb: 20,
    desconto: 10,
    precoInteiro: '53',
    precoCentavos: ',80',
    precoFormatado: '53,80',
    precoRaw: '53.80',
    descricao: 'Para projetos em crescimento com 10% de desconto progressivo.',
    destaque: true,
    badge: '★ Mais escolhido · 10% OFF',
    featured: true,
    emails: 'Até 20 contas',
    sites: 'Até 4 sites',
  },
  {
    id: '25gb',
    nome: '25 GB',
    gb: 25,
    desconto: 10,
    precoInteiro: '68',
    precoCentavos: ',75',
    precoFormatado: '68,75',
    precoRaw: '68.75',
    descricao: 'Mais espaço SSD com 10% de desconto para sites corporativos e lojas.',
    emails: 'Até 25 contas',
    sites: 'Até 5 sites',
  },
  {
    id: '50gb',
    nome: '50 GB',
    gb: 50,
    desconto: 15,
    precoInteiro: '127',
    precoCentavos: ',10',
    precoFormatado: '127,10',
    precoRaw: '127.10',
    descricao: 'Para projetos grandes, agências e e-commerces com 15% de desconto.',
    badge: '15% OFF',
    featured: true,
    emails: 'Até 50 contas',
    sites: 'Até 10 sites',
  },
  {
    id: '60gb',
    nome: '60 GB',
    gb: 60,
    desconto: 15,
    precoInteiro: '152',
    precoCentavos: ',49',
    precoFormatado: '152,49',
    precoRaw: '152.49',
    descricao: 'Amplo armazenamento SSD para múltiplos domínios e caixas de e-mail.',
    emails: 'Até 60 contas',
    sites: 'Até 12 sites',
  },
  {
    id: '80gb',
    nome: '80 GB',
    gb: 80,
    desconto: 15,
    precoInteiro: '203',
    precoCentavos: ',30',
    precoFormatado: '203,30',
    precoRaw: '203.30',
    descricao: 'Alta capacidade SSD com 15% de desconto e backup diário incluso.',
    emails: 'Até 80 contas',
    sites: 'Até 15 sites',
  },
  {
    id: '100gb',
    nome: '100 GB',
    gb: 100,
    desconto: 20,
    precoInteiro: '239',
    precoCentavos: ',20',
    precoFormatado: '239,20',
    precoRaw: '239.20',
    descricao: 'Para operações consolidadas e agências com 20% de desconto.',
    emails: 'Até 100 contas',
    sites: 'Até 20 sites',
  },
  {
    id: '150gb',
    nome: '150 GB',
    gb: 150,
    desconto: 25,
    precoInteiro: '336',
    precoCentavos: ',40',
    precoFormatado: '336,40',
    precoRaw: '336.40',
    descricao: 'Máximo custo-benefício com 25% de desconto para grandes volumes de dados.',
    emails: 'Ilimitado',
    sites: 'Até 30 sites',
  },
  {
    id: '200gb',
    nome: '200 GB',
    gb: 200,
    desconto: 25,
    precoInteiro: '448',
    precoCentavos: ',50',
    precoFormatado: '448,50',
    precoRaw: '448.50',
    descricao: 'Nossa maior faixa de espaço SSD (200 GB) com 25% de desconto e gestão dedicada.',
    emails: 'Ilimitado',
    sites: 'Ilimitados',
  },
];

export const FEATURED_PLANS = ALL_STORAGE_PLANS.filter((p) => p.featured);

export const HOME_FAQS = [
  {
    q: 'Vou ter suporte?',
    a: 'Sim! Um de nossos maiores diferenciais é o suporte humano ao cliente. Nossa equipe técnica gerencia o servidor e ajuda na configuração, migração e otimização via WhatsApp (32) 99916-0395 e e-mail contato@widehost.com.br.',
  },
  {
    q: 'Qual o melhor plano para o meu site?',
    a: 'Nossos planos escalam de 5 GB (R$ 14,95/mês) até 200 GB (R$ 448,50/mês) com descontos progressivos de até 25%. Você paga exatamente pelo espaço SSD que precisa e pode fazer upgrade a qualquer momento.',
  },
  {
    q: 'Quais as configurações do servidor dedicado da Wide Host?',
    a: 'Operamos em servidor dedicado em São Paulo (Datacenter Ascenty SP3 / SP4 / Matrix) com 16 x vCores, 16 GB de memória RAM, 300 GB SSD, link de 150 Mbps, sistema operacional AlmaLinux 8 / AlmaLinux 9, painel DirectAdmin, Apache, MySQL, PHP 7.* e 8.* e backup diário.',
  },
  {
    q: 'Qual painel de controle é utilizado?',
    a: 'Utilizamos o DirectAdmin, um painel moderno, ultraleve e em português para gerenciar arquivos, bancos MySQL, versões de PHP (7.* e 8.*), certificados SSL e contas de e-mail com muito menos consumo de recursos.',
  },
  {
    q: 'Os backups são feitos todos os dias?',
    a: 'Sim! Todos os planos contam com backup diário automático diretamente na nossa infraestrutura em São Paulo, garantindo segurança para seus arquivos, bancos MySQL e e-mails.',
  },
  {
    q: 'Quais versões de PHP e banco de dados estão disponíveis?',
    a: 'Suportamos múltiplas versões do PHP (7.* e 8.*), servidor web Apache otimizado e bancos de dados MySQL, prontos para WordPress, lojas virtuais, sistemas sob medida e aplicações modernas.',
  },
  {
    q: 'A migração do meu site é grátis?',
    a: 'Sim. Nossa equipe realiza a migração completa de arquivos, banco de dados MySQL e e-mails em até 24 horas, sem custo e sem tirar o seu site do ar. O domínio só é apontado depois que você aprovar.',
  },
  {
    q: 'Posso cancelar se não gostar?',
    a: 'Pode! Não exigimos fidelidade e oferecemos 7 dias de garantia incondicional com reembolso integral. O pagamento pode ser feito via Pix, cartão de crédito ou boleto.',
  },
  {
    q: 'Como funciona o desconto progressivo dos planos?',
    a: 'Quanto maior o espaço contratado, maior o desconto automático: 10% OFF em 20 GB e 25 GB, 15% OFF em 50 GB, 60 GB e 80 GB, 20% OFF em 100 GB e 25% OFF em 150 GB e 200 GB.',
  },
  {
    q: 'E se o meu site crescer?',
    a: 'Você pode subir de faixa (por exemplo, de 10 GB para 20 GB, 50 GB ou 100 GB) sem perder dados e sem tirar o site do ar — é só pedir no WhatsApp.',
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
    text: 'Migramos nossas páginas para o servidor em São Paulo da Wide Host e a diferença de velocidade foi imediata. O painel DirectAdmin é super rápido e o suporte resolve na hora.',
  },
  {
    initials: 'AM',
    name: 'Amanda Mendes',
    time: 'um mês atrás',
    role: 'Agência Web & WordPress',
    text: 'Começamos no plano de 20 GB e já escalamos para 100 GB com 20% de desconto. Ter backup diário, PHP 8 e atendimento humano no WhatsApp faz toda diferença.',
  },
];

export const COMPARISON_ROWS = [
  {
    tema: 'Datacenter',
    comum: 'Muitas vezes fora do Brasil, longe de quem acessa o seu site',
    widehost: 'São Paulo (Ascenty SP3 / SP4 / Matrix), menor ping no Brasil',
  },
  {
    tema: 'Servidor',
    comum: 'Ambiente superlotado sem gerenciamento técnico dedicado',
    widehost: 'Servidor dedicado 16 vCores, 16 GB RAM, SSD, AlmaLinux 8/9 e gerenciamento ativo',
  },
  {
    tema: 'Painel & Stack',
    comum: 'Painéis pesados e versões antigas de PHP sem opção de troca',
    widehost: 'DirectAdmin leve e rápido, Apache, MySQL e seletor PHP 7.* e 8.*',
  },
  {
    tema: 'Preços e Escala',
    comum: 'Preço em dólar ou planos engessados com saltos caros',
    widehost: 'A partir de R$ 14,95/mês (5 GB a 200 GB) com até 25% de desconto progressivo',
  },
  {
    tema: 'Backup',
    comum: 'Cobrado à parte ou realizado apenas uma vez por semana',
    widehost: 'Backup diário automático incluso em todos os planos',
  },
  {
    tema: 'Suporte',
    comum: 'Robô, respostas prontas e links de tutorial genéricos',
    widehost: 'Gente de verdade no WhatsApp (32) 99916-0395 e contato@widehost.com.br',
  },
];

export const VPS_N8N_PLANS = [
  {
    nome: 'VPS n8n Start',
    descricao: 'Ideal para automações essenciais, webhooks e primeiros agentes de IA.',
    preco: '89,00',
    specs: ['2 vCPUs dedicadas', '4 GB RAM DDR4', '40 GB SSD', 'n8n pré-instalado com SSL', 'Datacenter São Paulo (Ascenty)', 'Backup diário automático'],
  },
  {
    nome: 'VPS n8n Pro',
    destaque: true,
    badge: '★ Mais escolhido',
    descricao: 'Para agências e operações com múltiplos fluxos, WhatsApp API e IA 24/7.',
    preco: '149,00',
    specs: ['4 vCPUs dedicadas', '8 GB RAM DDR4', '80 GB SSD', 'n8n + Docker + Portainer prontos', 'Datacenter São Paulo (Ascenty)', 'Backup diário automático'],
  },
  {
    nome: 'VPS n8n Scale',
    descricao: 'Alta capacidade para filas pesadas, bancos vetoriais e múltiplos clientes.',
    preco: '269,00',
    specs: ['6 vCPUs dedicadas', '16 GB RAM DDR4', '160 GB SSD', 'n8n Queue Mode + Redis + Postgres', 'Datacenter São Paulo (Ascenty)', 'Suporte prioritário Wide Host'],
  },
];

export const ALTO_TRAFEGO_PLANS = [
  {
    nome: 'Plano 100 GB · 20% OFF',
    descricao: 'Para portais, e-commerces e projetos com alto volume de arquivos e acessos.',
    preco: '239,20',
    specs: ['100 GB de espaço SSD', '20% de desconto aplicado', 'Servidor 16 vCores em São Paulo (Ascenty)', 'DirectAdmin + Apache + MySQL + PHP 7.*/8.*', 'Backup diário automático', 'Gerenciamento e suporte prioritário'],
  },
  {
    nome: 'Plano 150 GB · 25% OFF',
    destaque: true,
    badge: '★ Recomendado · 25% OFF',
    descricao: 'Para grandes lançamentos, agências e operações intensivas em mídia.',
    preco: '336,40',
    specs: ['150 GB de espaço SSD', '25% de desconto aplicado', 'Servidor 16 vCores em São Paulo (Ascenty)', 'DirectAdmin + Apache + MySQL + PHP 7.*/8.*', 'Backup diário + migração assistida', 'Suporte direto no WhatsApp'],
  },
  {
    nome: 'Plano 200 GB · 25% OFF',
    descricao: 'Nossa maior faixa SSD (200 GB) ou servidor dedicado exclusivo sob medida.',
    preco: '448,50',
    specs: ['200 GB de espaço SSD', '25% de desconto aplicado', 'AlmaLinux 8/9 + 16 GB RAM + Link 150 Mbps', 'Gerenciamento 100% pela equipe Wide Host', 'Backup diário automático', 'Opção de servidor dedicado exclusivo'],
  },
];

export const EMAIL_PLANS = [
  {
    nome: 'E-mail Essencial',
    descricao: 'Para profissionais autônomos e pequenas empresas começando com domínio próprio.',
    preco: '24,90',
    specs: ['5 contas @suaempresa.com.br', '10 GB de espaço SSD', 'Webmail moderno + IMAP/SMTP', 'Antispam e antivírus corporativo', 'Configuração SPF, DKIM e DMARC'],
  },
  {
    nome: 'E-mail Empresarial',
    destaque: true,
    badge: '★ Mais escolhido',
    descricao: 'Para equipes que precisam de alta entregabilidade e mais espaço.',
    preco: '49,90',
    specs: ['15 contas @suaempresa.com.br', '25 GB de espaço SSD', 'Webmail + sincronização mobile', 'Proteção avançada contra phishing', 'Migração assistida de caixas antigas'],
  },
  {
    nome: 'E-mail Corporativo',
    descricao: 'Para empresas com alto volume de comunicação e múltiplas áreas.',
    preco: '99,90',
    specs: ['40 contas @suaempresa.com.br', '50 GB de espaço SSD', 'Reputação de IP monitorada', 'Backup diário de caixas postais', 'Suporte prioritário no WhatsApp'],
  },
];
