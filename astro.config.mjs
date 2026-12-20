import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
export default defineConfig({
  integrations: [mdx()],
  publicDir: process.argv.includes('dev') ? './docs' : './public',
  build: { inlineStylesheets: 'always' }
});
