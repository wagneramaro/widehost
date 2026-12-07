export interface SubpageContent {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  ctaTexto: string;
  destaqueTitulo?: string;
  destaqueTexto?: string;
}

const modules = import.meta.glob<{ default: SubpageContent }>(
  '../content/keystatic/paginas/*.json',
  { eager: true }
);

const pagesMap: Record<string, SubpageContent> = {};
for (const [filepath, mod] of Object.entries(modules)) {
  const filename = filepath.split('/').pop()?.replace(/\.json$/, '') || '';
  pagesMap[filename] = mod.default;
}

export function getSubpage(slug: string): SubpageContent {
  const found = pagesMap[slug];
  if (!found) {
    throw new Error(`Página Keystatic não encontrada: ${slug}`);
  }
  return found;
}
