// Prefixes a site-absolute path with Astro's `base` (e.g. /glo-prs-websites on GitHub Pages).
export const withBase = (path: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
