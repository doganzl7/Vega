import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xn--o39a782a41n9td.com',
  trailingSlash: 'never',
  integrations: [sitemap()]
});
