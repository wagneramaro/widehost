import configuracoesData from '../content/keystatic/configuracoes.json';
import servidorData from '../content/keystatic/servidor.json';
import planosData from '../content/keystatic/planos.json';
import homeData from '../content/keystatic/home.json';

const whatsappNumber = configuracoesData.whatsappNumber || '5532999160395';

export const SITE = {
  ...configuracoesData,
  whatsappNumber,
  whatsappBase: `https://api.whatsapp.com/send?phone=${whatsappNumber}`,
  whatsappLink(text?: string) {
    return text
      ? `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(text)}`
      : `https://api.whatsapp.com/send?phone=${whatsappNumber}`;
  },
  ogImage: '/img/og-widehost.jpg',
  logo: '/img/logo-widehost.svg',
  logoLight: '/img/logo-widehost-light.svg',
  foundingYear: '2020',
  region: 'MG',
  country: 'BR',
};

export const SERVER_SPECS = servidorData;

export const HOME_CONTENT = homeData;

export const PLANOS_META = {
  eyebrow: planosData.eyebrow,
  heading: planosData.heading,
  subtitle: planosData.subtitle,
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

export const ALL_STORAGE_PLANS: StoragePlan[] = planosData.lista.map((p) => {
  const [inteiro, centavosParte = '00'] = p.precoFormatado.split(',');
  return {
    ...p,
    precoInteiro: inteiro,
    precoCentavos: `,${centavosParte}`,
    precoRaw: p.precoFormatado.replace('.', '').replace(',', '.'),
    badge: p.badge || undefined,
  };
});

export const FEATURED_PLANS = ALL_STORAGE_PLANS.filter((p) => p.featured);

export const HOME_FAQS = homeData.faqs;

export const TESTIMONIALS = homeData.depoimentos;

export const COMPARISON_ROWS = [
  {
    tema: 'Datacenter',
    comum: 'Muitas vezes fora do Brasil, longe de quem acessa o seu site',
    widehost: `${SERVER_SPECS.datacenter}, menor ping no Brasil`,
  },
  {
    tema: 'Servidor',
    comum: 'Ambiente superlotado sem gerenciamento técnico dedicado',
    widehost: `Servidor dedicado ${SERVER_SPECS.cpu}, ${SERVER_SPECS.ram}, ${SERVER_SPECS.disk}, ${SERVER_SPECS.os} e gerenciamento ativo`,
  },
  {
    tema: 'Painel & Stack',
    comum: 'Painéis pesados e versões antigas de PHP sem opção de troca',
    widehost: `${SERVER_SPECS.panel} leve e rápido, ${SERVER_SPECS.webServer}, ${SERVER_SPECS.database} e seletor ${SERVER_SPECS.php}`,
  },
  {
    tema: 'Preços e Escala',
    comum: 'Preço em dólar ou planos engessados com saltos caros',
    widehost: `A partir de R$ ${ALL_STORAGE_PLANS[0]?.precoFormatado || '14,95'}/mês (5 GB a 200 GB) com até 25% de desconto progressivo`,
  },
  {
    tema: 'Backup',
    comum: 'Cobrado à parte ou realizado apenas uma vez por semana',
    widehost: `Backup ${SERVER_SPECS.backup.toLowerCase()} automático incluso em todos os planos`,
  },
  {
    tema: 'Suporte',
    comum: 'Robô, respostas prontas e links de tutorial genéricos',
    widehost: `Gente de verdade no WhatsApp ${SITE.phoneDisplay} e ${SITE.email}`,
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
    specs: ['100 GB de espaço SSD', '20% de desconto aplicado', `Servidor ${SERVER_SPECS.cpu} em ${SERVER_SPECS.datacenter}`, `${SERVER_SPECS.panel} + ${SERVER_SPECS.webServer} + ${SERVER_SPECS.database} + ${SERVER_SPECS.php}`, 'Backup diário automático', 'Gerenciamento e suporte prioritário'],
  },
  {
    nome: 'Plano 150 GB · 25% OFF',
    destaque: true,
    badge: '★ Recomendado · 25% OFF',
    descricao: 'Para grandes lançamentos, agências e operações intensivas em mídia.',
    preco: '336,40',
    specs: ['150 GB de espaço SSD', '25% de desconto aplicado', `Servidor ${SERVER_SPECS.cpu} em ${SERVER_SPECS.datacenter}`, `${SERVER_SPECS.panel} + ${SERVER_SPECS.webServer} + ${SERVER_SPECS.database} + ${SERVER_SPECS.php}`, 'Backup diário + migração assistida', 'Suporte direto no WhatsApp'],
  },
  {
    nome: 'Plano 200 GB · 25% OFF',
    descricao: 'Nossa maior faixa SSD (200 GB) ou servidor dedicado exclusivo sob medida.',
    preco: '448,50',
    specs: ['200 GB de espaço SSD', '25% de desconto aplicado', `${SERVER_SPECS.os} + ${SERVER_SPECS.ram} + Link ${SERVER_SPECS.link}`, 'Gerenciamento 100% pela equipe Wide Host', 'Backup diário automático', 'Opção de servidor dedicado exclusivo'],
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
