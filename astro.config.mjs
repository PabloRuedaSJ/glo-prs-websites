// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // set by the GitHub Pages workflow; unset locally
  site: process.env.ASTRO_SITE,
  base: process.env.ASTRO_BASE,
  redirects: {
    // wedding-site is a single page: old routes point to their chapter
    '/wedding-site/details': '/wedding-site/#cap2',
    '/wedding-site/agenda': '/wedding-site/#cap3',
    '/wedding-site/gifts': '/wedding-site/#cap4',
    '/wedding-site/faq': '/wedding-site/#cap5',
    '/wedding-site/rsvp': '/wedding-site/#cap6',
  },
});
