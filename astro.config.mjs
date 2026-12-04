import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sommar.eco.br',
  integrations: [sitemap()],
});
