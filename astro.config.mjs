// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow.
// GitHub Pages project site:  SITE_URL=https://<user>.github.io  BASE_PATH=/chandan-portfolio
// Custom domain:              SITE_URL=https://example.com        BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
});
