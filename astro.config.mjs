import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://loos3rsclub.github.io',
  trailingSlash: 'always',
  // Keep styles in files so the content security policy can forbid inline CSS.
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
});
