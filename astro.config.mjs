import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://ourganci.github.io',
  base: process.env.GITHUB_PAGES === 'true' ? '/wsc-homepage' : '/',
});
