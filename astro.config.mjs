import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitio } from './src/sitio.js';

export default defineConfig({
  site: sitio.url,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
