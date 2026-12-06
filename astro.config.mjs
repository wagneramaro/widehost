import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.widehost.com.br',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt-BR',
        locales: {
          'pt-BR': 'pt-BR',
        },
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
