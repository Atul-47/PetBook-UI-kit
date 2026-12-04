import { defineConfig } from 'astro/config';

// GitHub Pages deployment: set SITE_URL and BASE_PATH in your environment
// when building, or update the values below for your repository.
const site = process.env.SITE_URL || 'https://example.github.io/';
const base = process.env.BASE_PATH || '/animal-care-showcase/';

export default defineConfig({
  site,
  base,
  output: 'static'
});
