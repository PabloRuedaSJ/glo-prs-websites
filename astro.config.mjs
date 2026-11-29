// @ts-check
import { defineConfig } from 'astro/config';

// set by the GitHub Pages workflow (project site, e.g. /glo-prs-websites); unset locally
const base = process.env.ASTRO_BASE;
const to = (path) => `${base ?? ''}${path}`; // redirect targets aren't prefixed by Astro

// https://astro.build/config
export default defineConfig({
  site: process.env.ASTRO_SITE,
  base,
  redirects: {
    // wedding-site is a single page: old routes point to their chapter
    '/wedding-site/details': to('/wedding-site/#cap2'),
    '/wedding-site/agenda': to('/wedding-site/#cap3'),
    '/wedding-site/gifts': to('/wedding-site/#cap4'),
    '/wedding-site/faq': to('/wedding-site/#cap5'),
    '/wedding-site/rsvp': to('/wedding-site/#cap6'),
  },
});
