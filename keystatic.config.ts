import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: {
    kind: 'github',
    repo: {
      owner: 'wagneramaro',
      name: 'widehost',
    },
  },
  ui: {
    brand: {
      name: 'Wide Host CMS',
    },
    navigation: {
      'Configurações': ['configuracoes', 'servidor', 'planos'],
      'Conteúdo das Páginas': ['home', 'paginas'],
    },
  },
  singletons: {
    configuracoes: singleton({
      label: 'Dados da Empresa & Contato',
      path: 'src/content/keystatic/configuracoes',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Nome da empresa' }),
        legalName: fields.text({ label: 'Razão social' }),
        tagline: fields.text({ label: 'Slogan' }),
        url: fields.text({ label: 'URL do site' }),
        email: fields.text({ label: 'E-mail de contato' }),
        phoneDisplay: fields.text({ label: 'Telefone / WhatsApp (exibição)' }),
        phoneE164: fields.text({ label: 'Telefone E.164 (para SEO Schema)' }),
        whatsappNumber: fields.text({ label: 'Número WhatsApp (somente dígitos com DDI 55)' }),
        sla: fields.text({ label: 'SLA garantido (ex: 99,8%)' }),
        ratingValue: fields.text({ label: 'Nota no Google (ex: 5.0)' }),
        reviewCount: fields.text({ label: 'Quantidade de avaliações' }),
        avisoTextoLongo: fields.text({ label: 'Barra superior — Texto completo' }),
        avisoTextoCurto: fields.text({ label: 'Barra superior — Texto mobile' }),
        avisoCta: fields.text({ label: 'Barra superior — Botão' }),
        avisoLink: fields.text({ label: 'Barra superior — Link' }),
      },
    }),

    servidor: singleton({
      label: 'Servidor Dedicado (Especificações)',
      path: 'src/content/keystatic/servidor',
      format: { data: 'json' },
      schema: {
        cpu: fields.text({ label: 'Processamento (vCores)' }),
        datacenter: fields.text({ label: 'Datacenter' }),
        panel: fields.text({ label: 'Painel de Controle' }),
        os: fields.text({ label: 'Sistema Operacional' }),
        disk: fields.text({ label: 'Espaço em Disco' }),
        ram: fields.text({ label: 'Memória RAM' }),
        link: fields.text({ label: 'Link de Rede' }),
        managed: fields.text({ label: 'Gerenciamento' }),
        php: fields.text({ label: 'Versões PHP' }),
        webServer: fields.text({ label: 'Servidor Web' }),
        database: fields.text({ label: 'Banco de Dados' }),
        backup: fields.text({ label: 'Backup' }),
      },
    }),

    planos: singleton({
      label: 'Planos SSD (5 GB a 200 GB)',
      path: 'src/content/keystatic/planos',
      format: { data: 'json' },
      schema: {
        eyebrow: fields.text({ label: 'Etiqueta da seção' }),
        heading: fields.text({ label: 'Título da seção de planos' }),
        subtitle: fields.text({ label: 'Subtítulo da seção de planos', multiline: true }),
        lista: fields.array(
          fields.object({
            id: fields.text({ label: 'ID (ex: 20gb)' }),
            nome: fields.text({ label: 'Nome do plano (ex: 20 GB)' }),
            gb: fields.integer({ label: 'Espaço em GB' }),
            desconto: fields.integer({ label: 'Desconto (%)' }),
            precoFormatado: fields.text({ label: 'Valor final (ex: 53,80)' }),
            descricao: fields.text({ label: 'Descrição curta', multiline: true }),
            sites: fields.text({ label: 'Quantidade de sites' }),
            emails: fields.text({ label: 'Contas de e-mail' }),
            featured: fields.checkbox({ label: 'Exibir nos 4 cards principais' }),
            destaque: fields.checkbox({ label: 'Card escuro em destaque (Mais escolhido)' }),
            badge: fields.text({ label: 'Etiqueta do topo (opcional)' }),
          }),
          {
            label: 'Lista de Planos',
            itemLabel: (props) =>
              `${props.fields.nome.value || 'Novo plano'} — R$ ${props.fields.precoFormatado.value || '0,00'}${
                props.fields.desconto.value ? ` (${props.fields.desconto.value}% OFF)` : ''
              }`,
          }
        ),
      },
    }),

    home: singleton({
      label: 'Página Inicial (Home)',
      path: 'src/content/keystatic/home',
      format: { data: 'json' },
      schema: {
        seoTitle: fields.text({ label: 'SEO — Title' }),
        seoDescription: fields.text({ label: 'SEO — Meta Description', multiline: true }),
        heroEyebrow: fields.text({ label: 'Hero — Etiqueta superior' }),
        heroTituloInicio: fields.text({ label: 'Hero — Título (parte 1)' }),
        heroTituloDestaque: fields.text({ label: 'Hero — Título (em azul ciano)' }),
        heroTituloMeio: fields.text({ label: 'Hero — Título (meio)' }),
        heroTituloSublinhado: fields.text({ label: 'Hero — Palavra sublinhada' }),
        heroSubtitulo: fields.text({ label: 'Hero — Subtítulo', multiline: true }),
        heroCtaPrincipal: fields.text({ label: 'Hero — Botão principal' }),
        heroPrecoBase: fields.text({ label: 'Hero — Texto abaixo dos botões' }),
        faqs: fields.array(
          fields.object({
            q: fields.text({ label: 'Pergunta' }),
            a: fields.text({ label: 'Resposta', multiline: true }),
          }),
          {
            label: 'Perguntas Frequentes (FAQ)',
            itemLabel: (props) => props.fields.q.value || 'Nova pergunta',
          }
        ),
        depoimentos: fields.array(
          fields.object({
            initials: fields.text({ label: 'Iniciais (ex: HJ)' }),
            name: fields.text({ label: 'Nome do cliente' }),
            role: fields.text({ label: 'Cargo / segmento' }),
            time: fields.text({ label: 'Quando avaliou' }),
            text: fields.text({ label: 'Depoimento', multiline: true }),
          }),
          {
            label: 'Depoimentos de Clientes',
            itemLabel: (props) => props.fields.name.value || 'Novo depoimento',
          }
        ),
      },
    }),
  },

  collections: {
    paginas: collection({
      label: 'Subpáginas do Site',
      slugField: 'slug',
      path: 'src/content/keystatic/paginas/*',
      format: { data: 'json' },
      schema: {
        slug: fields.slug({
          name: { label: 'Nome da Página (referência)' },
          slug: {
            label: 'Slug / Rota (não altere para manter a URL)',
            description: 'Ex: hospedagem-wordpress, sobre-nos, contato, migracao',
          },
        }),
        seoTitle: fields.text({ label: 'SEO — Title' }),
        seoDescription: fields.text({ label: 'SEO — Meta Description', multiline: true }),
        eyebrow: fields.text({ label: 'Etiqueta acima do H1' }),
        h1: fields.text({ label: 'Título Principal (H1)' }),
        lead: fields.text({ label: 'Subtítulo / Descrição inicial', multiline: true }),
        ctaTexto: fields.text({ label: 'Texto do botão principal' }),
        destaqueTitulo: fields.text({ label: 'Card lateral — Título (opcional)' }),
        destaqueTexto: fields.text({ label: 'Card lateral — Descrição (opcional)', multiline: true }),
      },
    }),
  },
});
